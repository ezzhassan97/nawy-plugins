// Pulls still frames out of a screen recording so each step of a flow can be read as a screenshot.
// Usage: swift video_frames.swift <video> <output-folder> [every-seconds=2] [max-frames=40]
// Writes frame-001.jpg, frame-002.jpg … and prints each file with its time in the video.
import AVFoundation
import AppKit

let args = CommandLine.arguments
guard args.count >= 3 else {
    print("usage: swift video_frames.swift <video> <output-folder> [every-seconds=2] [max-frames=40]")
    exit(1)
}
let asset = AVURLAsset(url: URL(fileURLWithPath: args[1]))
let outDir = URL(fileURLWithPath: args[2], isDirectory: true)
let every = args.count > 3 ? Double(args[3]) ?? 2 : 2
let maxFrames = args.count > 4 ? Int(args[4]) ?? 40 : 40
try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)

let duration = CMTimeGetSeconds(asset.duration)
guard duration > 0 else { print("could not read a duration from \(args[1])"); exit(1) }
// Long recordings: spread the frames over the whole video instead of stopping early.
let step = max(every, duration / Double(maxFrames))
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true
generator.requestedTimeToleranceBefore = .zero
generator.requestedTimeToleranceAfter = .zero

var t = 0.0, n = 0
while t < duration && n < maxFrames {
    n += 1
    if let image = try? generator.copyCGImage(at: CMTime(seconds: t, preferredTimescale: 600), actualTime: nil),
       let data = NSBitmapImageRep(cgImage: image).representation(using: .jpeg, properties: [.compressionFactor: 0.8]) {
        let file = outDir.appendingPathComponent(String(format: "frame-%03d.jpg", n))
        try? data.write(to: file)
        print(String(format: "%@  at %.1fs", file.path, t))
    }
    t += step
}
print("\(n) frames from \(String(format: "%.1f", duration))s of video")
