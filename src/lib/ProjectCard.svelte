<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Project } from '#types/Project.ts';

	interface Props {
		project: Project;
	}

	let { project }: Props = $props();
</script>

<a
	class="project"
	style="background: {project.color}; border:2px solid {project.color}"
	href={resolve(project.link)}>{project.title}</a
>

<style lang="css">
	.project {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
		padding: 8px 16px;
		border-radius: 5px;
	}

	a,
	a:visited {
		color: black;
		display: block;
		height: 100%;
		width: 100%;
		font-weight: bold;
		text-decoration: none;
	}
</style>
