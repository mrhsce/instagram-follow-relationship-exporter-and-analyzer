let my_headers = {}

let list = [];
let requestCount = 0;
const maxRequests = 50;
let lastNextMaxId = null; // Store the last next_max_id

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const getRandomDelay = (min = 5000, max = 12000) => Math.floor(Math.random() * (max - min + 1)) + min;

const sendRequest = async (maxId = null) => {
    if (requestCount >= maxRequests) {
        console.log("❌ Reached max request limit before sending.");
        if (lastNextMaxId) {
            console.log("Last next_max_id:", lastNextMaxId);
        }
        downloadJSON(list);
        return;
    }

    let url = "https://www.instagram.com/api/v1/friendships/4287590682/following/?count=25";
    if (maxId) url += "&max_id=" + maxId;
    url += "&search_surface=follow_list_page";

    console.log(`\n🚀 Request #${requestCount + 1}`);
    if (maxId) console.log(`Using max_id: ${maxId}`);

    let res = await window.fetch(url, {
        headers: my_headers,  // You need to define this object based on browser request headers
        referrer: "https://www.instagram.com/mrhsce/following/",
        referrerPolicy: "strict-origin-when-cross-origin",
        method: "GET",
        mode: "cors",
        credentials: "include"
    });

    let data = await res.json();

    data.users.forEach(user => list.push(user));
    requestCount++;

    if (data.next_max_id) {
        lastNextMaxId = data.next_max_id;
        console.log(`Next max_id: ${data.next_max_id}`);
    }

    if (data.next_max_id && requestCount < maxRequests) {
        const waitTime = getRandomDelay();
        console.log(`⏱️ Waiting ${(waitTime / 1000).toFixed(1)} seconds before next request...`);
        await delay(waitTime);
        await sendRequest(data.next_max_id);
    } else {
        if (!data.next_max_id) {
            console.log("✅ No more pages to fetch. Pagination ended.");
        }
        if (requestCount >= maxRequests) {
            console.log("✅ Maximum number of requests reached.");
        }
        if (lastNextMaxId) {
            console.log("Last next_max_id:", lastNextMaxId);
        }
        downloadJSON(list);
    }
};

function downloadJSON(data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "followings.json";
    a.click();
    URL.revokeObjectURL(url);
    console.log("📦 Download triggered: followings.json");
}

// 🔄 Start the process
sendRequest();
