import SwiftUI

struct LaunchView: View {
    @State private var pulse = false

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [
                    Color(red: 0.13, green: 0.30, blue: 0.36),
                    Color(red: 0.54, green: 0.78, blue: 0.92),
                    Color(red: 1.00, green: 0.94, blue: 0.72)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            .ignoresSafeArea()

            VStack(spacing: 20) {
                PixelBadge()
                    .scaleEffect(pulse ? 1.04 : 0.96)
                    .animation(.easeInOut(duration: 0.9).repeatForever(autoreverses: true), value: pulse)

                VStack(spacing: 8) {
                    Text("Zemira's Pixels")
                        .font(.system(size: 34, weight: .black, design: .rounded))
                        .foregroundStyle(Color(red: 0.09, green: 0.13, blue: 0.16))
                        .multilineTextAlignment(.center)

                    Text("Tiny quests. Bright learning.")
                        .font(.system(size: 17, weight: .bold, design: .rounded))
                        .foregroundStyle(Color(red: 0.16, green: 0.22, blue: 0.27))
                }
            }
            .padding(28)
        }
        .onAppear {
            pulse = true
        }
    }
}

private struct PixelBadge: View {
    private let colors: [Color] = [
        Color(red: 0.95, green: 0.44, blue: 0.36),
        Color(red: 0.96, green: 0.78, blue: 0.30),
        Color(red: 0.42, green: 0.75, blue: 0.41),
        Color(red: 0.55, green: 0.78, blue: 1.00),
        Color(red: 0.61, green: 0.49, blue: 0.87),
        Color(red: 0.96, green: 0.63, blue: 0.73)
    ]

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: 28, style: .continuous)
                .fill(Color(red: 1.00, green: 0.96, blue: 0.84))
                .frame(width: 142, height: 142)
                .overlay(
                    RoundedRectangle(cornerRadius: 28, style: .continuous)
                        .stroke(Color(red: 0.09, green: 0.13, blue: 0.16), lineWidth: 6)
                )
                .shadow(color: Color.black.opacity(0.22), radius: 0, x: 0, y: 9)

            LazyVGrid(columns: Array(repeating: GridItem(.fixed(24), spacing: 6), count: 4), spacing: 6) {
                ForEach(0..<16, id: \.self) { index in
                    RoundedRectangle(cornerRadius: 3)
                        .fill(colors[index % colors.count])
                        .frame(width: 24, height: 24)
                }
            }
        }
    }
}
