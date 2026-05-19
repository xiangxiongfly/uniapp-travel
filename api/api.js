import request from "../utils/request.js";

export function fetchBanner() {
	return request("/user/getBanner")
}

export function fetchHomeList() {
	return request("/user/getHomeList")
}

export function fetchDetailProject() {
	return request("/detail/project")
}

export function fetchProjectInfo(id) {
	return request("/project/info", {
		id
	})
}

export function fetchLikeList() {
	return request("/like/list")
}

export function fetchLogin(code) {
	return request("/login", {
		code
	}, "POST")
}

export function fetchGetUserInfo() {
	return request("/getUserInfo");
}