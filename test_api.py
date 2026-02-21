import json
try:
    import requests
except ImportError:
    import urllib.request
    import urllib.error

    data = json.dumps({"username": "testuser1", "email": "test@test.com", "password": "Test1234!"}).encode()
    req = urllib.request.Request(
        "http://127.0.0.1:8000/api/auth/register/",
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    try:
        with urllib.request.urlopen(req) as resp:
            print(f"STATUS: {resp.status}")
            print(f"BODY: {resp.read().decode()}")
    except urllib.error.HTTPError as e:
        print(f"STATUS: {e.code}")
        print(f"BODY: {e.read().decode()}")
    except Exception as e:
        print(f"ERROR: {e}")
else:
    r = requests.post(
        "http://127.0.0.1:8000/api/auth/register/",
        json={"username": "testuser1", "email": "test@test.com", "password": "Test1234!"}
    )
    print(f"STATUS: {r.status_code}")
    print(f"BODY: {r.text}")
