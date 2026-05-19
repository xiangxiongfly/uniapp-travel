<script setup>
	import {
		ref
	} from "vue"
	import {
		onLoad
	} from "@dcloudio/uni-app"
	import {
		fetchProjectInfo
	} from "../../api/api"

	const showMap = ref(false)
	const detailInfo = ref({})

	onLoad((options) => {
		const {
			id
		} = options
		fetchProjectInfo(id).then(res => {
			showMap.value = true
			detailInfo.value = res
			// detailInfo.value.markers[0].iconPath = "/static/map-marker.png";
		})

	})
</script>
<template>
	<view class="line">
		<up-navbar bgColor="#00000000" :autoBack="true" leftIconColor="#000"></up-navbar>
		<view class="map">
			<map v-if="showMap" style="width:100%;height:900rpx" :markers="detailInfo.markers"
				:latitude="detailInfo.location[0]" :longitude="detailInfo.location[1]" :show-scale="true"
				name="map"></map>
		</view>
		<view class="info-wrap">
			<view class="title">当前游玩项目：{{detailInfo.title}}</view>
			<view class="stars">
				<text>项目推荐：</text>
				<up-rate v-model="detailInfo.count" :count="5" active-color="#FA3534"></up-rate>
			</view>
			<view>
				<up-scroll-list :indicator="true" indicator-color="#fff0f0" indicator-active-color="#f56c6c">
					<view class="item" v-for="(item,index) in detailInfo.other" :key="item.index">
						<image class="item-img" :src="item.url" mode="aspectFill"></image>
						<view class="item-title">{{item.name}}</view>
					</view>
				</up-scroll-list>
			</view>
		</view>
	</view>
</template>
<style scoped lang="scss">
	.info-wrap {
		padding: 20rpx;

		.title {
			font-size: 34rpx;
			font-weight: 700;
			color: #333;
		}

		.stars {
			font-size: 28rpx;
			margin: 20rpx 0 40rpx;
			display: flex;
		}
	}

	.item {
		margin-right: 20rpx;
		text-align: center;

		.item-img {
			width: 320rpx;
			height: 200rpx;
			border-radius: 14rpx;
		}

		.item-title {
			font-size: 28rpx;
			font-weight: 600;
			color: #333;
		}
	}
</style>