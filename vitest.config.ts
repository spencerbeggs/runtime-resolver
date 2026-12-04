import { AgentPlugin } from "@vitest-agent/plugin";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: {
				lines: 90,
				functions: 90,
				branches: 85,
				statements: 90,
			},
		}),
	],
	test: {
		projects: [
			{
				extends: true,
				test: {
					name: "runtime-resolver",
					environment: "node",
					include: ["package/src/**/*.{test,spec}.{ts,tsx,js,jsx}"],
					exclude: [
						...configDefaults.exclude,
						"package/src/**/__test__/{fixtures,snapshots,utils}/**",
						"package/src/**/dist/**",
					],
				},
			},
		],
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			thresholds: {
				lines: 80,
				functions: 80,
				branches: 75,
				statements: 80,
			},
		},
	},
});
