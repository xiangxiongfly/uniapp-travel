<script setup>
	import {
		ref,
		reactive,
		computed
	} from "vue"
	import {
		fetchLogin,
		fetchGetUserInfo
	} from "../../api/api";
	import {
		onLoad
	} from "@dcloudio/uni-app"

	const tokenRef = ref(null)
	const userInfoRef = ref(null)
	const show = ref(false)
	const nickName = ref("")
	const avatarUrl = ref("")

	const extraIcon1 = reactive({
		color: '#666666',
		size: '22',
		type: 'auth'
	})

	const extraIcon2 = reactive({
		color: '#566666',
		size: '22',
		type: 'cart'
	})

	const extraIcon3 = reactive({
		color: '#666666',
		size: '22',
		type: 'chatboxes'
	})

	const extraIcon4 = reactive({
		color: '#666666',
		size: '22',
		type: "email"
	})

	const extraIcon5 = reactive({
		color: '#666666',
		size: '22',
		type: 'gift'
	})

	onLoad(async () => {
		const token = uni.getStorageSync("token")
		if (Boolean(token)) {
			tokenRef.value = token
			const userInfo = JSON.parse(uni.getStorageSync("userInfo"))
			if (Boolean(userInfo)) {
				userInfoRef.value = userInfo
			} else {
				const userInfoRes = await fetchGetUserInfo()
				const {
					nickName,
					avatarUrl
				} = userInfoRes
				userInfoRef.value = {
					avatarUrl,
					nickName
				}
			}
		}
	})

	const login = () => {
		uni.showModal({
			title: "温馨提示",
			content: "授权微信登录后才能使用全部功能",
			success: (res) => {
				if (res.confirm) {
					uni.login({
						success: async (res) => {
							const {
								token
							} = await fetchLogin(res.code)
							tokenRef.value = token
							uni.setStorageSync("token", token)
							const {
								nickName,
								avatarUrl
							} = await fetchGetUserInfo()
							userInfoRef.value = {
								avatarUrl,
								nickName
							}
							uni.setStorageSync("userInfo", JSON.stringify(userInfoRef.value))
							uni.showToast({
								title: "登录成功"
							})

							showModal()
						},
						fail: (res) => {
							uni.showToast({
								title: "登录失败"
							})
						},
					})
				} else {
					uni.showToast({
						title: "取消了"
					})
				}
			}
		})
	}

	const onClose = () => {
		show.value = false
	}

	const showModal = () => {
		show.value = true
		nickName.value = userInfoRef.value.nickName
		avatarUrl.value = userInfoRef.value.avatarUrl
	}

	const logout = () => {
		uni.showModal({
			title: "退出登录",
			success: (res) => {
				if (res.confirm) {
					nickName.value = ""
					avatarUrl.value = ""
					tokenRef.value = null
					userInfoRef.value = null
					uni.removeStorage("token")
					uni.removeStorage("userInfo")
				}
			}
		})
	}
	const onChooseAvatar = (e) => {
		avatarUrl.value = e.detail.avatarUrl
	}
	const handleSubmit = () => {
		userInfoRef.value = {
			nickName: nickName.value,
			avatarUrl: avatarUrl.value
		}
		uni.setStorageSync("userInfo", JSON.stringify(userInfoRef.value))
		show.value = false
	}
</script>

<template>
	<view class="my-container">
		<view class="top border-box">
			<view class="setting">
				<view class="setting-left">
					<uni-icons type="calendar" size="30" color="#fff"></uni-icons>
					<text class="text">签到</text>
				</view>
				<view class="setting-right">
					<uni-icons type="gear" size="30" color="#fff"></uni-icons>
					<uni-icons type="chat" size="30" color="#fff"></uni-icons>
				</view>
			</view>
			<view class="user">
				<view class="user-top">
					<template v-if="Boolean(tokenRef) && Boolean(userInfoRef)">
						<image class="img" :src="userInfoRef.avatarUrl" mode="aspectFill"></image>
						<view class="text" @click="showModal">{{userInfoRef.nickName}}</view>
					</template>
					<template v-else>
						<image class="img" src="/static/tt.jpg" mode="aspectFill"></image>
						<view class="text" @click="login">请登录！</view>
					</template>
				</view>
				<view class="user-bottom">
					<view class="tools">
						<view class="num">11</view>
						<view class="label">点赞</view>
					</view>
					<view class="tools">
						<view class="num">12</view>
						<view class="label">喜欢</view>
					</view>
					<view class="tools">
						<view class="num">13</view>
						<view class="label">浏览</view>
					</view>
					<view class="tools">
						<view class="num">14</view>
						<view class="label">收藏</view>
					</view>
				</view>
			</view>
		</view>
		<view class="list">
			<uni-list>
				<uni-list-item :show-extra-icon="true" :extra-icon="extraIcon1" show-arrow title="个人信息"
					clickable></uni-list-item>
				<uni-list-item :show-extra-icon="true" :extra-icon="extraIcon2" show-arrow title="购物车"
					clickable></uni-list-item>
				<uni-list-item :show-extra-icon="true" :extra-icon="extraIcon3" show-arrow title="用户反馈"
					clickable></uni-list-item>
				<uni-list-item :show-extra-icon="true" :extra-icon="extraIcon4" show-arrow title="我的邮件"
					clickable></uni-list-item>
				<uni-list-item :show-extra-icon="true" :extra-icon="extraIcon5" show-arrow title="分享有礼"
					clickable></uni-list-item>
				<uni-list-item clickable @click="logout" v-if="Boolean(tokenRef)">
					<template #body>
						<view style="width: 100% ;text-align: center; color: #ff0000; font-weight: bold;">退出登录</view>
					</template>
				</uni-list-item>
			</uni-list>
		</view>
		<up-popup :show="show" closeable @close="onClose">
			<view class="popup">
				<view class="title">编辑您的头像昵称</view>
				<view class="flex">
					<view class="label">获取用户头像</view>
					<button class="avatar-wrap" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
						<image class="avatar" :src="avatarUrl"></image>
					</button>
				</view>
				<view class="flex">
					<view class="label">获取用户昵称</view>
					<input type="nickname" v-model="nickName" />
				</view>
				<button type=" primary" size="default" @click="handleSubmit">确定</button>
			</view>
		</up-popup>
	</view>
</template>

<style scoped lang="scss">
	.my-container {
		height: 100vh;
		background-color: #f5f5f5;

		.top {
			width: 100%;
			position: relative;
			overflow: hidden;
			padding: 40rpx 20rpx 20rpx;
			z-index: 1;

			&::after {
				content: "";
				width: 140%;
				height: 200px;
				position: absolute;
				z-index: -1;
				top: 0;
				left: -20%;
				background-color: #00aaff;
				border-radius: 0 0 50% 50%;
			}

			.setting {
				display: flex;
				justify-content: space-between;
				align-items: center;

				&-left {
					width: 18%;
					display: flex;
					justify-content: space-around;
					align-items: center;

					.text {
						font-size: 30rpx;
						color: #fff;
					}
				}
			}

			.user {
				margin-top: 35rpx;
				padding: 30rpx;
				background-color: #fff;
				box-shadow: 1rpx 10rpx 20rpx #ececec;
				border-radius: 16rpx;

				&-top {
					display: flex;
					justify-content: flex-start;
					align-items: center;
					margin-bottom: 30rpx;

					.img {
						width: 100rpx;
						height: 100rpx;
						border-radius: 50%;
						margin-right: 20rpx;
					}

					.text {
						font-size: 30rpx;
						font-weight: bold;
						color: #333;
					}
				}

				&-bottom {
					display: flex;
					justify-content: space-around;
					align-items: center;

					.tools {
						text-align: center;

						.num {
							color: #000;
							font-size: 33rpx;
							font-weight: bold;
						}

						.label {
							color: #757575;
							font-size: 26rpx;
							margin-top: 10rpx;
						}
					}
				}
			}
		}

		.list {
			height: 200rpx;
			margin: -10rpx auto 0;
			padding: 20rpx;
			border-radius: 12rpx;
		}

		.popup {
			padding: 20rpx;
			border-radius: 20rpx 20rpx 0 0;

			.title {
				margin-bottom: 20rpx;
				font-size: 40rpx;
				text-align: center;
			}

			.flex {
				display: flex;
				justify-content: flex-start;
				align-items: center;
				border-bottom: 1px solid #f5f5f5;
				padding: 24rpx 0;

				.label {
					margin-right: 10rpx;
				}
			}

			.avatar-wrap {
				border: none;
				border-radius: 10rpx;
				width: 70rpx;
				height: 70rpx;
				margin-left: 20rpx;
				padding: 0;

				.avatar {
					width: 70rpx;
					height: 70rpx;
				}
			}
		}
	}
</style>