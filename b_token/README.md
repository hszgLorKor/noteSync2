# b_token

**Description:**  
backend component only accessable via docker network.  
Handles token generation, updates validation checks and information gathering based on existing tokens  
using jason web token  

  

**API-rules**
```
Route                     | HTTP-Method         | Input-Information                                                  | Output-Information               | Description
____________________________________________________________________________________________________________________________________________________________________________________________
/                         | PUT                 | token: String                                                      | 200 - token: String
____________________________________________________________________________________________________________________________________________________________________________________________
/                         | POST                | username: String                                                   | 200 - token: String
                                                | role: String ("admin, "student, "viewer")                         
                                                | (opt)lifetime: String (eg. "1h", default: "10min")
____________________________________________________________________________________________________________________________________________________________________________________________
/user/:token              | GET                 | Token: String                                                      | 200 - username: String

____________________________________________________________________________________________________________________________________________________________________________________________
/permissionLevel          | POST                | token: String                                                      | 200 - message: String
                                                | allowedRoles: String[]
____________________________________________________________________________________________________________________________________________________________________________________________
/health                   | GET                 | /                                                                  | 200 - message: String             | Added for docker-health checks
                                                
```
