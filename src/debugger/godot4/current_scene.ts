import { existsSync } from "node:fs";

type SceneResolution = { filename: string } | { error: string };

export function resolve_current_scene(filename: string | undefined, sceneExists = existsSync): SceneResolution {
	if (filename === undefined) {
		return { error: "No active editor. Open a file to launch it." };
	}

	if (filename.endsWith(".gd")) {
		const scene = filename.replace(".gd", ".tscn");
		if (!sceneExists(scene)) {
			return { error: `Can't find associated scene file for ${scene}` };
		}
		return { filename: scene };
	}

	// Godot 4 treats only these positional file extensions as a scene path.
	// Other files (including launch.json) are ignored as a launch target.
	if (![".scn", ".tscn", ".escn", ".res", ".tres"].some((extension) => filename.endsWith(extension))) {
		return { error: "The active file is not a scene. Open a scene or its associated GDScript to launch it." };
	}

	return { filename };
}
