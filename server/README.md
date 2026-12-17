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
  message: ########
  data: []  // contains changed data
}
```
