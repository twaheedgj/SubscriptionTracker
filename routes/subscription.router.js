import { Router } from "express";
import Authorize from "../middlewares/auth.middleware.js";
import {createSubscription} from "../controllers/subscription.controller.js";
const subscriptionRouter = Router();


subscriptionRouter.get('/', (req, res) => {
    res.send({ title: "Subscription List" });
});

subscriptionRouter.get('/:id', (req, res) => {
    res.send({ title: `Subscription with ID ${req.params.id}` });
});

subscriptionRouter.post('/', Authorize, createSubscription);

subscriptionRouter.put('/:id', (req, res) => {
    res.send({ title: `Update Subscription with ID ${req.params.id}` });
});

subscriptionRouter.delete('/:id', (req, res) => {
    res.send({ title: `Delete Subscription with ID ${req.params.id}` });
});


subscriptionRouter.get('/user/:id', (req, res) => {
    res.send({ title: `Subscriptions for User with ID ${req.params.id}` });
});

subscriptionRouter.put("/:id/cancel", (req, res) => {
    res.send({ title: `Cancel Subscription with ID ${req.params.id}` });
});
subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.send({ title: "Upcoming Subscription Renewals" });
}); 

export default subscriptionRouter;