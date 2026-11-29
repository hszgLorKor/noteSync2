# p_db_lectures

**Description:**  
database component only accessable via docker network.  
Handles read/write action requested by backend components on the 'lectures' collection  
lectures are stored with an unique id


**API-rules**
```
Route             | HTTP-Method         | Input-Information                                                  | Output-Information                      | Description
________________________________________________________________________________________________________________________________________________________________________________________
/add              | POST                | lectureName: String                                                | 200 - message: String
                                        | date: Integer (unix in ms)
                                        | (opt)description: String
                                        | (opt)lecturer: String
                                        | (opt)room: String
                                        | (opt)start: false (default true)
                                        | (opt)information: String
                                        | (opt)online: true (default false)
________________________________________________________________________________________________________________________________________________________________________________________
/edit             | PUT                 | id: Integer                                                       | 200 - message: String
                                        | (opt)date: Integer (unix in ms)                                   | updates: { updates: updatedValues }
                                        | (opt)lectureName: String
                                        | (opt)lecturer: String
                                        | (opt)room: String
                                        | (opt)start: false (default true)
                                        | (opt)information: String
                                        | (opt)online: true (default false)
________________________________________________________________________________________________________________________________________________________________________________________
/next/:count      | GET                 | (opt)count: Integer(1-100)                                         | 200 - Data: Json[{}]
________________________________________________________________________________________________________________________________________________________________________________________
/one/:id          | GET                 | (opt)count: Integer(1-100)                                         | 200 - Data: Json{}
________________________________________________________________________________________________________________________________________________________________________________________
/health                                 | GET                | /                                             | 200 - message: String                   | Added for docker-health checks
```
