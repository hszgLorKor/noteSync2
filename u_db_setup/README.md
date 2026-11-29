# u_db_setup

**Description:**  
utility component defined by own compose file  
run after main-service-containers are up and healthy  
creates / resets / sets rules for the MongoDB-collections (databases)  
-> drops existing data/collections, if exist  
-> creates scheme for all collections (seen in ./setup/setupCollectionname.js)  
-> inserts default user "admin" with password: "passwordpassword"  
-> inserts calendar of matrikel iibb24 for summer semester 26 reading the publicly available .ics file

