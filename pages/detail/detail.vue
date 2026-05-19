<script setup>
	import {
		onLoad
	} from "@dcloudio/uni-app";
	import {
		ref
	} from "vue"
	import {
		fetchDetailProject
	} from "../../api/api";

	const details = ref({
		dt: ""
	})
	const projectList = ref([])

	onLoad(async (options) => {
		const detail = JSON.parse(decodeURIComponent(options.detail))
		details.value.dt = detail
		projectList.value = await fetchDetailProject()
	})

	const toLine = (item) => {
		uni.navigateTo({
			url: `/pages/line/line?id=${item.id}`
		})
	}
</script>

<template>
	<view class="detail-container">
		<up-navbar bgColor="#00000000" :autoBack="true" leftIconColor="#fff"></up-navbar>
		<view class="container">
			<image class="image" :src="details.dt.img" mode="aspectFill"></image>
			<view class="content">
				<view>
					<text class="title">{{details.dt.title}}</text>
					<up-tag text="5A风景区" size="mini" shape="circle"></up-tag>
				</view>
				<view class="introduce">
					<view class="sub-title">景区介绍</view>
					<view class="detail">{{details.dt.introduce}}</view>
				</view>

				<view class="time">
					<text class="sub-title">开发时间</text>
					<text class="detail">{{details.dt.times}}</text>
				</view>

				<view class="recommend">
					<view class="title">游玩推荐</view>
					<view class="list">
						<view class="item" v-for="(item,index) in projectList" :key="index" @click="toLine(item)">
							<image :src="item.url" mode="aspectFill"></image>
							<view class="tag">{{item.tag}}</view>
							<view class="info-wrap">
								<view class="sub-title">{{item.title}}</view>
								<view class="detail-wrap">
									<up-icon name="map" color="#9c9c9c" size="16"></up-icon>
									<text class="detail">{{item.desc}}</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<style scoped lang="scss">
	.detail-container {
		background-color: #f5f5f5;

		.container {
			.image {
				width: 100%;
				height: 600rpx;
			}

			.content {
				width: 100%;
				height: 700rpx;
				background-color: #fff;
				padding: 35rpx 30rpx;
				box-sizing: border-box;
				border-radius: 0 30rpx;
				position: relative;

				.introduce {
					margin-top: 20rpx;
				}

				.time {
					margin-top: 20rpx;
				}

				.recommend {
					margin-top: 20rpx;

					.list {
						display: flex;
						flex-wrap: wrap;
						justify-content: space-around;

						.item {
							position: relative;
							width: 48%;
							margin-bottom: 20rpx;
							box-shadow: 1px 2px 3px #e5e5e5;
							border-top-left-radius: 20rpx;
							border-top-right-radius: 20rpx;
							overflow: hidden;

							image {
								width: 100%;
								height: 200rpx;
							}

							.tag {
								position: absolute;
								top: 0;
								left: 0;
								border-top-left-radius: 20rpx;
								border-bottom-right-radius: 20rpx;
								color: #fff;
								background-color: #ffaa7f;
								text-align: center;
								font-size: 22rpx;
								padding: 10rpx 20rpx;
								box-sizing: border-box;
							}

							.info-wrap {
								padding: 10rpx 15rpx;

								.detail-wrap {
									display: flex;
									justify-content: flex-start;
									align-items: center;
								}
							}
						}
					}
				}
			}
		}
	}
</style>