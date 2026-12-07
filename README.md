**Steps to setup the project**

1. Clone the project

`git clone https://github.com/karraanvesh/TodoListApi.git <ProjectName>`

2. Move in to the folder structure 

`cd <ProjectName>`

3. Install npm dependencies

`npm install`

4. Create a .env file and configure the below environment variables

- PORT=3000
- DB_USERNAME
- DB_PASSWORD
- DB_HOST
- DB_NAME SALT_ROUNDS
- SECRET_KEY

5. Create a TODOS database in MYSQL Workbench

6. Create Users and Tasks tables in the TODOS database 

7. Run the project

`npm start`

# Restful Api's

- signup : 
    - Endoint : http://localhost:3000/api/v1/user/signup
    - Request : POST

- signin :
    - Endoint : http://localhost:3000/api/v1/user/signin
    - Request : POST

- Create Task : 
    - Endoint : http://localhost:3000/api/v2/todos/
    - Request : POST

- Get tasks by filter : 
    - Endoint : http://localhost:3000/api/v2/todos?page={page_number}&limit={number_of_tasks_to_be_fetched}
    - Request : GET

- Delete task : 
    - Endoint : http://localhost:3000/api/v2/todos/{task_id}
    - Request : DELETE

- Update task : 
    - Endoint : http://localhost:3000/api/v2/todos/{task_id}
    - Request : PATCH


# DB Design

- Users -> id ( Primary Key ) , name , email , password , created_at , updated_at
- Tasks -> id ( Primary Key ), title , description , userId (Foreign Key references Users(id)) , created_at , updated_at
- Relationship -> User has many Tasks and Task belongs to a User (one to many)


## Project URL

https://roadmap.sh/projects/blogging-platform-api