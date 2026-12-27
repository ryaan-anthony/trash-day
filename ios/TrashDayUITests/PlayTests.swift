import XCTest

/// Plays for a moment and saves pictures, which tools/check_shots.py then looks at.
final class PlayTests: XCTestCase {
    private let folder = URL(fileURLWithPath: "/tmp/trash-shots", isDirectory: true)

    private func snap(_ name: String) throws {
        let png = XCUIScreen.main.screenshot().pngRepresentation
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        try png.write(to: folder.appendingPathComponent(name + ".png"))
    }

    func testPlay() throws {
        XCUIDevice.shared.orientation = .portrait
        let app = XCUIApplication()
        app.launch()
        func at(_ x: Double, _ y: Double) -> XCUICoordinate { app.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y)) }
        sleep(20)
        try snap("1-garage")
        at(0.88, 0.48).tap() // the green arrow
        sleep(8)
        try snap("2-map")
        at(0.32, 0.83).tap() // the street next to the garage
        sleep(12)
        try snap("3-street")
        at(0.49, 0.745).tap() // the nearest bin
        sleep(8)
        try snap("4-bin")
        XCUIDevice.shared.press(.home)
        sleep(3)
        app.activate()
        sleep(8)
        try snap("5-resumed")
        app.terminate()
        app.launch()
        sleep(15)
        try snap("6-reopened")
        XCTAssertEqual(app.state, .runningForeground)
    }
}
