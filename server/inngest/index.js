import { Inngest } from "inngest";
import User from "../models/User.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "movie-ticket-booking" });

//save user data to a database
const syncUserCreation = inngest.createFunction(
  { id: 'sync-user-from-clerk', triggers: { event: 'clerk/user.created' } },
  async ({ event }) => {
    const { id, first_Name, last_Name, email_addresses, image_url } = event.data;
    const userData = {
      _id: id,
      name: `${first_Name}+" "+${last_Name}`,
      email: email_addresses[0].email_address,
      image: image_url
    }
    await User.create(userData);

  }
)
//delete user from database
const deleteUserDeletion = inngest.createFunction(
  { id: 'delete-user-with-clerk', triggers: { event: 'clerk/user.deleted' } },
  async ({ event }) => {
    const { id } = event.data;
    await User.findByIdAndDelete(id);
  }
)

//update user data in database
const updateUserUpdate = inngest.createFunction(
  { id: 'update-user-from-clerk', triggers: { event: 'clerk/user.updated' } },
  async ({ event }) => {
    const { id, first_Name, last_Name, email_addresses, image_url } = event.data;
    const userData = {
      _id: id,
      name: `${first_Name}+" "+${last_Name}`,
      email: email_addresses[0].email_address,
      image: image_url
    }
    await User.findByIdAndUpdate(id, userData);
  }
)

// Create an empty array where we'll export future Inngest functions
export const functions = [syncUserCreation, deleteUserDeletion, updateUserUpdate];
