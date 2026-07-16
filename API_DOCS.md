# API Documentation

## Endpoints

### Auth

#### `POST /auth/signup`

Signup


#### `POST /auth/register`

Signup


#### `POST /auth/login`

Login


#### `GET /auth/me`

Me


#### `POST /auth/logout`

Logout


### Contact

#### `GET /contacts`

Get Contacts


#### `GET /contacts/search`

Search Contacts


#### `GET /contacts/{contact_id}`

Get Contact


#### `POST /contacts`

Create Contact


#### `PUT /contacts/{contact_id}`

Update Contact


#### `DELETE /contacts/{contact_id}`

Delete Contact


#### `POST /contacts/{contact_id}/notes`

Add Note


#### `GET /contacts/{contact_id}/notes`

Get Notes


#### `POST /contacts/{contact_id}/interactions`

Add Interaction


#### `GET /contacts/{contact_id}/interactions`

Get Interactions


### Pipeline

#### `GET /pipelines`

Get Pipelines


#### `GET /pipelines/{pipeline_id}`

Get Pipeline


#### `POST /pipelines`

Create Pipeline


#### `PUT /pipelines/{pipeline_id}`

Update Pipeline


#### `DELETE /pipelines/{pipeline_id}`

Delete Pipeline


### Seed

#### `POST /seed`

Seed Data


### Stats

#### `GET /stats/pipeline`

Get Pipeline Stats


### User

#### `GET /users/me`

Get Current User Endpoint

