import SwiftUI
import Combine
import UIKit
import WebKit

// MARK: - 四面カベ（walls.html を表示する）

struct WallsView: View {
    @Environment(\.dismiss) private var dismiss
    @StateObject private var controller = WallsController()

    var body: some View {
        ZStack(alignment: .topLeading) {
            WallsWebView(controller: controller)
                .ignoresSafeArea()
            // ふだんはゲームの中の「部屋にもどる」で閉じる。読み込めていないときだけ×を出す
            if !controller.loaded {
                VStack(alignment: .leading, spacing: 16) {
                    Button {
                        dismiss()
                    } label: {
                        Image(systemName: "xmark")
                            .font(.headline)
                            .foregroundStyle(.white)
                            .frame(width: 44, height: 44)
                            .background(.ultraThinMaterial, in: Circle())
                    }
                    if !WallsWebView.isAvailable {
                        Text("walls.html が見つかりません。Xcode でアプリに追加してください。")
                            .font(.headline)
                            .foregroundStyle(.white)
                    }
                }
                .padding(.leading, 16)
                .padding(.top, 8)
            }
        }
        .background(Color(hex: 0x1D1524).ignoresSafeArea())
        .onAppear {
            controller.onClose = { dismiss() }
        }
    }
}

struct WallsWebView: UIViewRepresentable {
    let controller: WallsController

    static var url: URL? { Bundle.main.url(forResource: "walls", withExtension: "html") }
    static var isAvailable: Bool { url != nil }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.mediaTypesRequiringUserActionForPlayback = []
        config.allowsInlineMediaPlayback = true
        config.userContentController.add(controller, name: "walls")
        let web = WKWebView(frame: .zero, configuration: config)
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.isScrollEnabled = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.navigationDelegate = controller
        if let url = Self.url {
            web.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        }
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}
}

/// 四面カベ(JavaScript)とのやりとり
@MainActor
final class WallsController: NSObject, ObservableObject, WKNavigationDelegate, WKScriptMessageHandler {
    @Published var loaded = false
    var onClose: (() -> Void)?

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        loaded = true
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        if message.body as? String == "close" { onClose?() }
    }
}
