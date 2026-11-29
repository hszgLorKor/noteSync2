# p_db_users

**Description:**  
database component only accessable via docker network.  
Handles read/write action requested by backend components on the 'users' collection  
usernames are stored and read in lowercase  
passwords are hashed using bcryptjs
users are automatically assigned an unique (augmenting) id  
when registering/changing user information, checks for already existing information (no double usernames/emails etc.)


**API-rules**
```
Route                        | HTTP-Method        | Input-Information                                | Output-Information                            | Description
________________________________________________________________________________________________________________________________________________________________________________________________
/login                       | POST               | username: String                                 | 200 - message: String
                                                  | password: String
________________________________________________________________________________________________________________________________________________________________________________________________
/register                    | POST               | username: String                                 | 200 - message: String
                                                  | password: String                                 | userid: Integer
                                                  | email: String                                    | permissionLevel: Integer
                                                  | (opt)permissionLevel: Int(1-3)
________________________________________________________________________________________________________________________________________________________________________________________________
/delete/:username            | DELETE             | username: String                                 | 200 - message: String
________________________________________________________________________________________________________________________________________________________________________________________________
/change/username             | PUT                | username: String                                 | 200 - message: String
                                                  | newUsername: String
________________________________________________________________________________________________________________________________________________________________________________________________
/change/email                | PUT                | username: String                                 | 200 - message: String
                                                  | newEmail: String
________________________________________________________________________________________________________________________________________________________________________________________________
/change/permission-level     | PUT                | username: String                                 | 200 - message: String
                                                  | newEmail: String
________________________________________________________________________________________________________________________________________________________________________________________________
/change/password             | PUT                | username: String                                 | 200 - message: String
                                                  | newPassword: String
________________________________________________________________________________________________________________________________________________________________________________________________
/permission-level/:username  | GET                | username: String                                 | 200 - permissionLevel: Integer
________________________________________________________________________________________________________________________________________________________________________________________________
/user/:email                 | GET                | email: String                                    | 200 - username: String
________________________________________________________________________________________________________________________________________________________________________________________________
/user                        | POST               | (opt)username: String                            | 200 - userInformation:                     | Returns all information about user
                                                  | (opt)userid: Integer                                      Json{all columns except password}   | Disregarded http-Method's for simplicity
                                                  | (opt)email: String
                                                  | (at least one needed)
________________________________________________________________________________________________________________________________________________________________________________________________
/all                         | GET                | /                                                | 200 - users: Json[]                        | Returns all users in the collection
________________________________________________________________________________________________________________________________________________________________________________________________
/health                      | GET                | /                                                | 200 - message: String                      | Added for docker-health checks

```
