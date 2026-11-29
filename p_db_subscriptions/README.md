# p_db_subscriptions

**Description:**  
database component only accessable via docker network.  
Handles read/write action requested by backend components on the 'subscriptions' collection  
when registering a new subscription, checks if the subscription already exists  
userID/authorID are foreign keys from the users database




**API-rules**
```
Route                         | HTTP-Method         | Input-Information                 | Output-Information                                              | Description
_________________________________________________________________________________________________________________________________________________________________________________________________
/user/:userID                 | GET                 | userID: Integer (userid)          | 200 - subscritpions:
                                                                                        | Json [{ userID: Integer, authorID: Integer, lectures: boolean}]
_________________________________________________________________________________________________________________________________________________________________________________________________
/lectures                     | POST                | userID: Integer                   | 200 - message: String                                           | "Lectures" is the "calendar"
_________________________________________________________________________________________________________________________________________________________________________________________________
/lectures/:userID             | DELETE              | userID: Integer                   | 200 - message: String
_________________________________________________________________________________________________________________________________________________________________________________________________
/lectures/all                 | GET                 | /                                 | 200 - userID [[userID: Integer}]                                | All subscriptions to lectures
_________________________________________________________________________________________________________________________________________________________________________________________________
/author                       | POST                | userID: Integer                   | 200 - message: String
                                                    | authorID: Integer                        
_________________________________________________________________________________________________________________________________________________________________________________________________
/author/:userID/:authorID     | DELETE              | userID: Integer                   | 200 - message: String
                                                    | authorID: Integer                       
_________________________________________________________________________________________________________________________________________________________________________________________________
/authors/all/:id              | GET                 | /                                 | 200 - authorSubscriptions:
                                                                                        | Json[{userID: Integer, authorID: Integer, lectures: false }]    | All subscriptions to authors
_________________________________________________________________________________________________________________________________________________________________________________________________
/author/:authorID             | GET                 | authorID: Integer                 | 200 - subscripedUserIDs: Json[]                                 | Subscriptions to one author
_________________________________________________________________________________________________________________________________________________________________________________________________
/health                       | GET                 | /                                 | 200 - message: String                                           | Added for docker-health checks
                                        
```
