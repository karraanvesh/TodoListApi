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

# Restful Api Endpoints : 

- signup : 
    - Endoint : http://localhost:3000/api/v1/user/signup
    - Request : POST
    - Expectes name , email and password of the user in the request body
    - Response : Returns the 200 OK , if the user is created successfully

- signin :
    - Endoint : http://localhost:3000/api/v1/user/signin
    - Request : POST
    - Expects email , password of the user in the request body
    - Response : Returns a JWT Token , if the user is able to singin successfully

- Create Task : 
    - Endoint : http://localhost:3000/api/v2/todos/
    - Request : POST
    - Expects JWT Token in request headers and title , description of the task in request body
    - Response : Returns 201 Created , if the task is created successfully

- Get tasks by filter : 
    - Endoint : http://localhost:3000/api/v2/todos?page={page_number}&limit={number_of_tasks_to_be_fetched}
    - Request : GET
    - Expects JWT Token in request headers and page , limit to be passed in the query params
    - Response : Returns the tasks based on the page and limit (by implementing the pagination)

- Delete task : 
    - Endoint : http://localhost:3000/api/v2/todos/{task_id}
    - Request : DELETE
    - Expects JWT Token in request headers and the task_id in the Url params
    - Response : Returns 204 No content , if the task is deleted successfully

- Update task : 
    - Endoint : http://localhost:3000/api/v2/todos/{task_id}
    - Request : PATCH
    - Expects : JWT Token in request headers and the task_id in the  Url params
    - Response : Returns the updated task , if the task is updated successfully



# DB Design

- Users -> id ( Primary Key ) , name , email , password , created_at , updated_at
- Tasks -> id ( Primary Key ), title , description , userId (Foreign Key references Users(id)) , created_at , updated_at
- Relationship -> User has many Tasks and Task belongs to a User (one to many)


## Project URL

https://roadmap.sh/projects/blogging-platform-api