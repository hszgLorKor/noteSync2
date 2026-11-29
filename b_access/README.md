# b_access

**Description:**  
backend component accessable via domain/api/access  
Handles access requests from the frontend 
usecase: user wants to access domain/dashboard  
-> frontend makes request to domain/api/access/dashboard  
-> receives confirmation/denial of access  
-> shows user dashboard / denies user access

was supposed to be part of /auth, but due to a communication error in the team is now its own component


**API-rules**
```
Route                        | HTTP-Method        | Input-Information            | Output-Information                        | Description
________________________________________________________________________________________________________________________________________________________________________________________________
/:page                       | GET                | page: String                 | 200 - message: String                     | checks if token is valid/was generated with the needed
                                                  | token: String                                                            | permissionLevels to access content

```
