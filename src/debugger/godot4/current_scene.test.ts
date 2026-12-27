import { expect } from "chai";
import { resolve_current_scene } from "./current_scene";

suite("Godot 4 current scene launch", () => {
	for (const path of [
		"/game/.vscode/launch.json",
		"C:\\game\\README.md",
		"/game/shader.gdshader",
		"/game/model.glb",
	]) {
		test(`rejects a non-scene active file: ${path}`, () => {
			expect(resolve_current_scene(path)).to.have.property("error").that.includes("Open a scene");
		});
	}

	for (const extension of ["scn", "tscn", "escn", "res", "tres"]) {
		test(`allows Godot's positional scene extension .${extension}`, () => {
			const filename = `/game/My Scene.${extension}`;
			expect(resolve_current_scene(filename)).to.deep.equal({ filename });
		});
	}

	test("launches the scene associated with an active GDScript", () => {
		expect(resolve_current_scene("C:\\game\\player.gd", (path) => path === "C:\\game\\player.tscn")).to.deep.equal({
			filename: "C:\\game\\player.tscn",
		});
	});

	test("diagnoses a missing associated scene", () => {
		expect(resolve_current_scene("/game/player.gd", () => false)).to.deep.equal({
			error: "Can't find associated scene file for /game/player.tscn",
		});
	});

	test("diagnoses a missing active editor", () => {
		expect(resolve_current_scene(undefined)).to.deep.equal({
			error: "No active editor. Open a file to launch it.",
		});
	});
});
