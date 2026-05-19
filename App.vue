<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	@import "@/uni_modules/uview-plus/index.scss";

	/*每个页面公共css */
	.border-box {
		box-sizing: border-box;
	}

	.title {
		font-size: 36rpx;
		font-weight: 700;
		color: #111;
		margin-bottom: 15rpx;
		text-overflow: ellipsis;
		margin-right: 20rpx;
	}

	.sub-title {
		color: #111;
		font-weight: 700;
		font-size: 28rpx;
		margin-right: 20rpx;
	}

	.detail {
		font-size: 26rpx;
		color: #8a8a8a;
		line-height: 40rpx;
	}

	.ellipsis-1 {
		overflow: hidden;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		text-overflow: ellipsis;
	}

	.ellipsis-2 {
		overflow: hidden;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		text-overflow: ellipsis;
	}
</style>