# Deploy Zemira's Pixels

## GitHub Pages

The web app is static and can be served directly from the repository root.

```powershell
gh auth login -h github.com -w
gh repo create zemiras-pixels --public --source . --remote origin --push
gh api repos/:owner/zemiras-pixels/pages -f source.branch=main -f source.path=/
```

After Pages finishes building, the live app will be available at:

```text
https://<your-github-username>.github.io/zemiras-pixels/
```

## iOS

Open `ios/ZemirasPixels-iOS/ZemirasPixels.xcodeproj` in Xcode. The wrapper bundles `ios/ZemirasPixels-iOS/WebApp` and can also load a hosted fallback URL.
