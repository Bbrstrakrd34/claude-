import SwiftUI
import Combine
import UIKit
import WebKit

// MARK: - 大富豪（daifugo.html を表示する）

struct DaifugoView: View {
    @EnvironmentObject var game: GameState
    @Environment(\.dismiss) private var dismiss
    @StateObject private var controller = DaifugoController()

    var body: some View {
        ZStack(alignment: .topLeading) {
            DaifugoWebView(controller: controller)
                .ignoresSafeArea()
            Button {
                dismiss()
            } label: {
                Image(systemName: "xmark")
                    .font(.headline)
                    .foregroundStyle(.white)
                    .frame(width: 40, height: 40)
                    .background(.ultraThinMaterial, in: Circle())
            }
            .padding(.leading, 16)
            .padding(.top, 8)
        }
        .background(Color(hex: 0x07080D).ignoresSafeArea())
        .onAppear {
            let game = self.game
            let c = controller
            if !game.data.name.isEmpty {
                c.run("daifugo.setName(\(DaifugoController.json(game.data.name)))")
            }
            // スタートが押されたら、ポイントを払えるか確認する
            c.onRequestStart = { [weak c] in
                guard let c else { return }
                if game.pay(1, minStage: .kid) {
                    c.run("daifugo.start()")
                } else {
                    c.run("daifugo.denied(\(DaifugoController.json(game.message)))")
                }
            }
            // 自分の順位が決まったら、ごほうび
            c.onGameOver = { [weak c] rank in
                let text = game.rewardDaifugo(rank: rank)
                c?.run("daifugo.showReward(\(DaifugoController.json(text)))")
            }
        }
    }
}

struct DaifugoWebView: UIViewRepresentable {
    let controller: DaifugoController

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.userContentController.add(controller, name: "daifugo")
        let web = WKWebView(frame: .zero, configuration: config)
        web.isOpaque = false
        web.scrollView.isScrollEnabled = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.navigationDelegate = controller
        controller.web = web
        if let url = Bundle.main.url(forResource: "daifugo", withExtension: "html") {
            web.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        }
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}
}

/// 大富豪(JavaScript)とのやりとり
@MainActor
final class DaifugoController: NSObject, ObservableObject, WKNavigationDelegate, WKScriptMessageHandler {
    weak var web: WKWebView?
    private var loaded = false
    private var queue: [String] = []
    var onRequestStart: (() -> Void)?
    var onGameOver: ((Int) -> Void)?

    private struct Message: Decodable {
        let type: String
        let rank: Int?
    }

    func run(_ js: String) {
        guard loaded, let web else {
            queue.append(js)
            return
        }
        web.evaluateJavaScript(js, completionHandler: nil)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        loaded = true
        let pending = queue
        queue = []
        for js in pending { webView.evaluateJavaScript(js, completionHandler: nil) }
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard let text = message.body as? String,
              let data = text.data(using: .utf8),
              let msg = try? JSONDecoder().decode(Message.self, from: data) else { return }
        switch msg.type {
        case "requestStart": onRequestStart?()
        case "over": onGameOver?(msg.rank ?? 4)
        default: break
        }
    }

    static func json<T: Encodable>(_ v: T) -> String {
        guard let d = try? JSONEncoder().encode(v), let s = String(data: d, encoding: .utf8) else { return "null" }
        return s
    }
}
