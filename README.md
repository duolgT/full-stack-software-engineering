# The Core Data Layer

Based on duolgT/full-stack-software-engineering at 8c6ef24. Use Node 22+, npm and a MongoDB replica set. No credentials are included. The temporary userId field allows impersonation during development. Keep this exercise private until sign-in is implemented.

## Run in PowerShell

In the extracted project folder, run `npm ci`. If using the patch, run `git apply --check core-data-layer.patch` followed by `git apply core-data-layer.patch` from the repository root before installing. The patch leaves previously tracked dist and node_modules files alone. Review changes before staging.

For local MongoDB with mongod and mongosh installed, use a free port 27017. In a first terminal run

```powershell
New-Item -ItemType Directory -Force .data
mongod --dbpath .data --replSet rs0 --bind_ip 127.0.0.1
```

Keep it running. In a second terminal initialize once and wait for PRIMARY.

```powershell
mongosh --eval 'rs.initiate()'
mongosh --eval 'rs.status().members[0].stateStr'
```

Alternatively set $env:MONGODB_URI to your Atlas connection string with a database name. For tests set $env:TEST_MONGODB_URI to a separate development cluster URI with a single host or SRV address. The test creates and drops its own randomly named database and uses port 34129. Both variables default to local rs0. Transactions keep the community and admin record together.

```powershell
npm test
npm run start:dev
```

## Try the endpoints

Run once in a new PowerShell terminal. Repeating the same email, slug or membership returns 409. Copy the returned _id values when using Postman.

```powershell
$api = 'http://localhost:3000/api'
function Send-ApiPost($path, $data) {
  Invoke-RestMethod -Method Post -Uri "$api/$path" -ContentType 'application/json' -Body ($data | ConvertTo-Json -Depth 4)
}
$a = Send-ApiPost users @{name='Duol'; email='duol@example.org'; profile=@{location='Kakuma'; bio='Developer'}; skills=@('React','JavaScript')}
$b = Send-ApiPost users @{name='Amina'; email='amina@example.org'}
Invoke-RestMethod "$api/users/$($a._id)"
$c = Send-ApiPost communities @{name='Developers Kenya'; description='Coding in Kakuma'; type='professional'; userId=$a._id}
Invoke-RestMethod "$api/communities/$($c._id)"
Invoke-RestMethod "$api/communities?search=Kakuma"
Send-ApiPost "communities/$($c._id)/members" @{userId=$b._id}
```

The first user becomes admin automatically. The second joins as member. Invalid IDs and unexpected fields return 400. Missing users or communities return 404. MongoDB text search covers words in names and descriptions. The old in-memory sample records are omitted. The API returns MongoDB _id values in place of the former id strings.

# Full-Stack Software Engineering

## Week 0 — Join the Cohort

This assignment demonstrates fundamental TypeScript concepts through a personal cohort introduction.

### Concepts demonstrated

- TypeScript interfaces
- Optional properties
- Typed constants
- Arrays of strings
- Function parameters and return types
- Template literals

### How to run

```bash
npm install
npx tsx cohort/duoldanielgatbel.ts
```

### Expected output

My name is Duol Daniel Gatbel, I am based in Kakuma, Kenya, and my goals are to become a full-stack software engineer, master the MERN stack, build scalable and secure applications.