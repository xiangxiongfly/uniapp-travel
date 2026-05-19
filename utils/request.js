import {
	resolve
} from "dns"

const baseUrl = "https://m1.apifoxmock.com/m1/4728220-0-default/api"

export default function request(url, data = {}, method = "GET") {
	return new Promise((resolve, reject) => {
		uni.request({
			url: baseUrl + url,
			data,
			method,
			header: {
				token: uni.getStorageSync("token") || ""
			},
			success: (res) => {
				if (res.statusCode === 200) {
					const {
						data,
						code,
						msg
					} = res.data
					if (code === 1) {
						resolve(data);
					} else {
						uni.showToast({
							title: msg,
							icon: "none"
						})
						reject(msg)
					}
				} else {
					uni.showToast({
						title: `网络请求失败${res.statusCode}`,
						icon: "none"
					})
					reject(`网络请求失败${res.statusCode}`)
				}
			},
			fail: (err) => {
				uni.showToast({
					title: "请求失败",
					icon: "none"
				})
				reject(err)
			}
		})
	})
}