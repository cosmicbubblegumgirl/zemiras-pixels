import SwiftUI
import UIKit
import WebKit

struct PixelsWebView: UIViewRepresentable {
    let localIndexURL: URL?
    let localReadAccessURL: URL?
    let fallbackURL: URL

    func makeCoordinator() -> Coordinator {
        Coordinator(appHost: fallbackURL.host)
    }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = true

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = true
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.backgroundColor = UIColor(red: 0.94, green: 0.90, blue: 0.82, alpha: 1)
        webView.isOpaque = false

        if let localIndexURL, let localReadAccessURL {
            webView.loadFileURL(localIndexURL, allowingReadAccessTo: localReadAccessURL)
        } else {
            var request = URLRequest(url: fallbackURL)
            request.cachePolicy = .returnCacheDataElseLoad
            request.timeoutInterval = 30
            webView.load(request)
        }

        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        private let appHost: String?

        init(appHost: String?) {
            self.appHost = appHost?.lowercased()
        }

        func webView(
            _ webView: WKWebView,
            decidePolicyFor navigationAction: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
            guard let url = navigationAction.request.url else {
                decisionHandler(.cancel)
                return
            }

            if url.isFileURL || url.scheme == "about" {
                decisionHandler(.allow)
                return
            }

            if navigationAction.targetFrame == nil {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
                return
            }

            let isMainFrame = navigationAction.targetFrame?.isMainFrame == true
            let host = url.host?.lowercased()
            let isAppHost = host == appHost

            if isMainFrame && !isAppHost && ["http", "https"].contains(url.scheme?.lowercased()) {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
                return
            }

            decisionHandler(.allow)
        }

        func webView(
            _ webView: WKWebView,
            createWebViewWith configuration: WKWebViewConfiguration,
            for navigationAction: WKNavigationAction,
            windowFeatures: WKWindowFeatures
        ) -> WKWebView? {
            if navigationAction.targetFrame == nil, let url = navigationAction.request.url {
                UIApplication.shared.open(url)
            }
            return nil
        }
    }
}
