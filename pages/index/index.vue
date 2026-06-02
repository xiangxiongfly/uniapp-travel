<script setup>
	import {
		ref
	} from "vue"
	import {
		onLoad,
		onReachBottom,
		onPageScroll
	} from "@dcloudio/uni-app";
	import {
		fetchBanner,
		fetchHomeList
	} from "../../api/api";

	const refreshing = ref(false)
	const keyword = ref("")
	const banners = ref([])
	const items = ref([])
	const showTop = ref(false)
	const loadmoreProps = ref({
		status: 'loadmore',
		marginTop: 0,
		marginBottom: 50
	})

	onLoad(() => {
		onRefresh()
	})

	const onRefresh = () => {
		refreshing.value = true
		fetchBanner().then((res) => {
			banners.value = res.bannerList
		})
		fetchHomeList().then(res => {
			items.value = res
			refreshing.value = false
			loadmoreProps.value.status = 'loadmore'
		})
	}

	onPageScroll((e) => {
		if (e.scrollTop > 300) {
			showTop.value = true
		} else {
			showTop.value = false
		}
	})

	onReachBottom(() => {
		if (loadmoreProps.value.status === 'loadmore') {
			loadmoreProps.value.status = 'loading'
			setTimeout(() => {
				loadMore()
				loadmoreProps.value.status = 'loadmore'
			}, 1000)
		}
	})

	const loadMore = () => {
		const length = items.value.length
		for (let i = 0; i < length; i++) {
			const index = uni.$u.random(0, items.value.length - 1)
			const item = JSON.parse(JSON.stringify(items.value[index]))
			item.id = uni.$u.guid()
			items.value.push(item)
		}
	}

	const toTop = () => {
		uni.pageScrollTo({
			scrollTop: 0,
			duration: 30
		})
	}

	const toDetail = (item) => {
		const detail = JSON.stringify(item)
		uni.navigateTo({
			url: `/pages/detail/detail?detail=${encodeURIComponent(detail)}`
		})
	}
</script>
<template>
	<view class="container">
		<up-pull-refresh :refreshing="refreshing" @refresh="onRefresh" :showLoadmore="true"
			:loadmoreProps="loadmoreProps">
			<up-search placeholder="请输入关键字" v-model="keyword" bg-color="#e3e3e3"></up-search>
			<up-swiper class="swiper" v-if="banners.length>0" :list="banners" radius="8" autoplay heigth="160"
				keyName="image" showTitle></up-swiper>
			<up-notice-bar class="notice-bar" text="hello world!!!"></up-notice-bar>
			<view class="list">
				<up-waterfall columns="2" v-model="items">
					<template v-slot:column="{colList,colIndex}">
						<view class="item" v-for="(item,index) in colList" :key="index" @click="toDetail(item)">
							<up-lazy-load :image="item.img" border-radius="16rpx" :index="index"></up-lazy-load>
							<view class="title">{{item.title}}</view>
							<view class="times">{{item.times}}</view>
							<view class="tag">
								<view class="tag-owner">{{item.tag[0]}}</view>
								<view class="tag-text">{{item.tag[1]}}</view>
							</view>
							<view class="isDot" v-if="item.isDot">
								{{item.isDot}}
							</view>
						</view>
					</template>
				</up-waterfall>
			</view>
		</up-pull-refresh>
		<view class="top" v-if="showTop" @click="toTop">
			<up-icon name="arrow-upward" size="28" color="#fff"></up-icon>
		</view>
	</view>
</template>
<style lang="scss">
	page {
		background-color: rgb(240, 240, 240);
		height: 100%;
	}
</style>
<style scoped lang="scss">
	.container {
		padding: 20rpx 20px;

		.swiper {
			margin-top: 20rpx;
		}

		.notice-bar {
			margin-top: 20rpx;
		}

		.list {
			margin: 20rpx 0;

			.item {
				margin: 10rpx 10rpx 10rpx 0;
				padding: 16rpx;
				border-radius: 16rpx;
				background-color: #fff;
				position: relative;

				.title {
					font-size: 30rpx;
					margin-top: 10rpx;
					color: #303133;
				}

				.times {
					font-size: 24rpx;
					margin-top: 10rpx;
					color: #777;
				}

				.tag {
					display: flex;
					margin-top: 10rpx;

					.tag-owner {
						border: 1rpx solid #fca381;
						border-radius: 50rpx;
						color: #fa0;
						font-size: 20rpx;
						display: flex;
						align-items: center;
						padding: 4rpx 14rpx;
					}

					.tag-text {
						border: 1rpx solid #00aaff;
						border-radius: 50rpx;
						color: #00aaff;
						margin-left: 20rpx;
						font-size: 20rpx;
						display: flex;
						align-items: center;
						padding: 4rpx 14rpx;

					}
				}

				.isDot {
					position: absolute;
					top: 20rpx;
					right: 20rpx;
					font-size: 24rpx;
					color: #fff;
					line-height: 32rpx;
					background-color: #ff0000;
					text-align: center;
					border-radius: 10rpx;
					padding: 4rpx 10rpx;
				}
			}
		}

		.top {
			width: 44rpx;
			height: 44rpx;
			position: fixed;
			bottom: 120rpx;
			right: 30rpx;
			padding: 20rpx;
			border-radius: 50%;
			background-color: rgba(0, 0, 0, 0.5);
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
</style>