# BASIC PERN APP

## API GUIDE

BASE: `/todos`
| Method | Path  | Description |
| --- | --- | --- |
| GET | / | Get todos |
| POST | / | Create a todo |
| GET | /:id | Get a specific todo |
| PUT | /:id | Update a todo |
| DELETE | /:id | Delete a todo |

### Common response body
```
{
  statusCode = Numeric,
  data: can be List or Object,  // contains changed data
  message: String,
  success: Boolean
}
```

Example response for
`GET /todos/7`
```
{
    "statusCode": 200,
    "data": [
        {
            "id": 7,
            "description": "775 Everette Crest"
        }
    ],
    "message": "Todo fetched",
    "success": true
}
```
