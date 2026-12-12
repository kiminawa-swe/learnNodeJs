# Job Tracker API

A REST API for tracking job applications, built with Node.js and Express.
Data is stored in a JSON file.

## Run it

```
npm install
npm run dev
```
Server runs at http://localhost:3000

## Endpoints

| Method | URL | What it does |
|---|---|---|
| GET | /applications | List all (filter with ?status= and ?company=) |
| GET | /applications/:id | Get one |
| GET | /applications/stats | Count by status |
| POST | /applications | Create |
| PUT | /applications/:id | Update |
| DELETE | /applications/:id | Delete |

## Example

POST /applications
```json
{ "company": "Meta", "role": "SWE", "status": "applied" }
```

## Structure

- `app.js`: server setup, middleware, error handlers
- `routes/`: which URL goes to which function
- `controllers/`: the logic
- `data.json`: storage

## What I learned / next steps

I learn basic of node js and know how API is created at the most basic level , and for the next 
step I will replace data.json with MYSQL as database to further improve my skills in Software Engineering
