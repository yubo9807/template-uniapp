<template>
	<view class="content">
        <image class="logo" src="../../static/logo.png"></image>
		<view>
				<text class="title">{{title}}</text>
		</view>
		<u-button text="月落"></u-button>
		<u--text text="我用十年青春,赴你最后之约"></u--text>
	</view>
</template>

<script lang="ts">
export default {
	setup() {
		console.log(1111111)
	}
};
</script>

<style>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin: 200rpx auto 50rpx auto;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
