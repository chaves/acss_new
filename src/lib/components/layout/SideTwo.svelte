<div class="side-two">
	<div class="side">
		<slot name="side1"></slot>
	</div>
	<div class="side">
		<slot name="side2"></slot>
	</div>
</div>

<style>
	.side-two {
		display: flex;
		flex-wrap: wrap;
		align-content: flex-start;
	}

	.side {
		flex: 1 1 auto;
		width: 100%;
		padding: 1.5rem;
	}

	@media (min-width: 1024px) {
		.side {
			width: 50%;
		}
	}
</style>
