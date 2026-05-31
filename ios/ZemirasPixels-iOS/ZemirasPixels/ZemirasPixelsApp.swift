import SwiftUI

@main
struct ZemirasPixelsApp: App {
    var body: some Scene {
        WindowGroup {
            RootView()
        }
    }
}

private struct RootView: View {
    private let hostedURL = URL(string: "https://zemiras-pixels.vercel.app")!
    @State private var showLaunch = true

    var body: some View {
        ZStack {
            PixelsWebView(
                localIndexURL: Bundle.main.url(
                    forResource: "index",
                    withExtension: "html",
                    subdirectory: "WebApp"
                ),
                localReadAccessURL: Bundle.main.resourceURL?.appendingPathComponent("WebApp"),
                fallbackURL: hostedURL
            )
            .ignoresSafeArea()

            if showLaunch {
                LaunchView()
                    .transition(.opacity)
            }
        }
        .onAppear {
            DispatchQueue.main.asyncAfter(deadline: .now() + 2.4) {
                withAnimation(.easeOut(duration: 0.35)) {
                    showLaunch = false
                }
            }
        }
    }
}
