<script setup>
	import {
		ref
	} from "vue"
	import {
		onLoad
	} from "@dcloudio/uni-app"
	import {
		fetchLikeList
	} from "../../api/api"

	const likeData = ref({})
	onLoad(async () => {
		const res = await fetchLikeList()
		likeData.value = res
	})

	const toDetail = (item) => {
		const detail = JSON.stringify(item)
		uni.navigateTo({
			url: `/pages/detail/detail?detail=${encodeURIComponent(detail)}`
		})
	}
</script>
<template>
	<view class="like-container">
		<view class="like-list">
			<view class="item" v-for="(item,index) in likeData" :key="index" @click="toDetail(item)">
				<image class="img" :src="item.img" mode="aspectFill"></image>
				<view class="info-wrap">
					<div class="title">{{item.title}}</div>
					<div class="text ellipsis-2">{{item.introduce}}</div>
				</view>
			</view>
		</view>
	</view>
</template>
<style scoped lang="scss">
	.like-container {
		padding: 30rpx;

		.like-list {
			display: flex;
			justify-content: space-between;
			flex-wrap: wrap;

			.item {
				position: relative;
				width: 48%;
				margin-bottom: 20rpx;
				box-shadow: 1px 2px 3px #e5e5e5;
				border-top-left-radius: 20rpx;
				border-top-right-radius: 20rpx;
				overflow: hidden;

				.img {
					width: 100%;
					height: 200rpx;
				}

				.info-wrap {
					padding: 10rpx 15rpx;

					.title {
						font-size: 28rpx;
						font-weight: 700;
						color: #111;
						margin-bottom: 15rpx;
					}

					.text {
						font-size: 26rpx;
						color: #8a8a8a;
					}
				}
			}
		}
	}
</style>