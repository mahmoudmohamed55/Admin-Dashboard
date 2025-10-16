import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Alert, Button, MenuItem, Snackbar, Stack } from "@mui/material";
import { useForm } from "react-hook-form";
import Header from "../Components/Header";

const regEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const phoneRegExp = /^(?:\+20|0)?1[0125][0-9]{8}$/;
const passwordRegExp =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const data = [
  {
    value: "Admin",
    label: "Admin",
  },
  {
    value: "Manger",
    label: "Manger",
  },
  {
    value: "User",
    label: "User",
  },
];

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [open, setOpen] = React.useState(false);

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  const handleClick = () => {
    setOpen(true);
  };

  const onSubmit = (data) => {
    console.log(data);
    handleClick();
  };

  return (
    <Box>
      <Header Tittle="CREATE USER" subTitle="Create a New User Profile" />
      <Box
        onSubmit={handleSubmit(onSubmit)}
        component={"form"}
        sx={{ display: "flex", flexDirection: "column", gap: 3 }}
      >
        <Stack sx={{ gap: 2 }} direction={"row"}>
          {" "}
          <TextField
            // @ts-ignore
            error={errors.firstName}
            sx={{ flex: 1 }}
            id="firstName"
            label="First Name"
            variant="filled"
            {...register("firstName", { required: true, minLength: 3 })}
            aria-invalid={errors.firstName ? "true" : "false"}
            helperText={
              errors.firstName?.type === "required"
                ? "First name is required "
                : errors.firstName?.type === "minLength"
                ? "At least 3 characters"
                : ""
            }
          />
          <TextField
            sx={{ flex: 1 }}
            id="lastName"
            label="Last Name"
            variant="filled"
            {...register("lastName", { required: true, minLength: 3 })}
            aria-invalid={errors.lastName ? "true" : "false"}
            helperText={
              errors.lastName?.type === "required"
                ? "Last name is required "
                : errors.lastName?.type === "minLength"
                ? "At least 3 characters"
                : ""
            }
            // @ts-ignore
            error={errors.lastName}
          />
        </Stack>
        <TextField
          id="email"
          {...register("email", {
            required: true,
            pattern: regEmail,
          })}
          label="Email"
          variant="filled"
          // @ts-ignore
          error={errors.email}
          helperText={
            errors.email?.type === "required"
              ? "Email is required"
              : errors.email?.type === "pattern"
              ? "Invalid email address"
              : ""
          }
        />
        <TextField
          label="Password"
          {...register("password", { required: true, pattern: passwordRegExp })}
          error={Boolean(errors.password)}
          helperText={
            errors.password?.type === "required"
              ? "Password is required"
              : errors.password?.type === "pattern"
              ? "Invalid password"
              : ""
          }
          variant="filled"
        />
        <TextField
          label="Contact Number"
          variant="filled"
          {...register("phone", { required: true, pattern: phoneRegExp })}
          // @ts-ignore
          error={errors.phone}
          helperText={
            errors.phone?.type === "required"
              ? "Phone number is required"
              : errors.phone?.type === "pattern"
              ? "Invalid phone number"
              : ""
          }
        />
        <TextField label="Adress" {...register("address")} variant="filled" />

        <TextField
          id="filled-select-currency"
          select
          label="Role"
          defaultValue="User"
          variant="filled"
          {...register("role")}
        >
          {data.map((option, index) => (
            <MenuItem key={index} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <Box sx={{ display: "flex", justifyContent: "end" }} component={"div"}>
          <Button
            sx={{ textTransform: "capitalize" }}
            variant="contained"
            type="submit"
          >
            Create New User
          </Button>
          <Snackbar
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            open={open}
            autoHideDuration={3000}
            onClose={handleClose}
          >
            <Alert onClose={handleClose} severity="info" sx={{ width: "100%" }}>
              Account created successfully
            </Alert>
          </Snackbar>
        </Box>
      </Box>
    </Box>
  );
};

export default Form;
