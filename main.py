import json

# Load data from JSON files
with open('followers.json', 'r', encoding='utf-8') as f:
    followers_data = json.load(f)

with open('followings.json', 'r', encoding='utf-8') as f:
    following_data = json.load(f)

# Create sets of user IDs
followers_ids = {user['pk'] for user in followers_data}
following_ids = {user['pk'] for user in following_data}

# Users you follow who don't follow you back
not_following_back = [
    {"username": user["username"], "full_name": user["full_name"]}
    for user in following_data
    if user['pk'] not in followers_ids
]

# Users who follow you, but you don't follow back
followers_not_followed_back = [
    user for user in followers_data if user['pk'] not in following_ids
]

# Output results
print(f"People you follow who don't follow you back ({len(not_following_back)}):")
for user in not_following_back:
    print(f"- {user['username']} ({user['full_name']})")

print(f"\nNumber of people who follow you but you don't follow back: {len(followers_not_followed_back)}")
