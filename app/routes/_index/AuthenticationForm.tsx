import {
  Anchor,
  Button,
  Checkbox,
  Divider,
  Group,
  Paper,
  PaperProps,
  PasswordInput,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { upperFirst, useToggle } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  Form,
  useActionData,
  useNavigation,
  useSubmit,
} from "@remix-run/react";
import { useEffect } from "react";

import GoogleIcon from "~/icons/GoogleIcon";

import { action } from "./route";

export function AuthenticationForm(props: PaperProps) {
  const [type, toggle] = useToggle(["login", "register"]);
  const actionData = useActionData<typeof action>();
  const submit = useSubmit();
  const navigation = useNavigation();

  const pending = navigation.formAction === "/?index";

  console.log(pending);

  useEffect(() => {
    console.log(actionData);

    if (actionData?.error) {
      console.log(actionData.error);
      notifications.show({
        title: "An error occurred",
        message: actionData.error,
        color: "red",
      });
    }
  }, [actionData]);

  const form = useForm({
    initialValues: {
      email: "",
      name: "",
      password: "",
      terms: true,
    },

    validate: {
      email: (val) =>
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val)
          ? null
          : "Invalid email",
      password: (val) =>
        val.length <= 6
          ? "Password should include at least 6 characters"
          : null,
    },
  });

  return (
    <Paper radius="md" p="xl" withBorder {...props}>
      <Text size="lg" fw={500}>
        Welcome to GSD, {type} with
      </Text>

      <Group grow mb="md" mt="md">
        <Button leftSection={<GoogleIcon />} variant="default" radius="xl">
          Google
        </Button>
      </Group>

      <Divider label="Or continue with email" labelPosition="center" my="lg" />

      <Form
        onSubmit={form.onSubmit((data) => {
          submit(
            { data: JSON.stringify(data), type: type },
            {
              method: "POST",
            },
          );
        })}
      >
        <Stack>
          {type === "register" ? (
            <TextInput
              required
              label="Name"
              placeholder="Your name"
              value={form.values.name}
              onChange={(event) =>
                form.setFieldValue("name", event.currentTarget.value)
              }
              radius="md"
            />
          ) : null}

          <TextInput
            required
            label="Email"
            placeholder="creator@example.com"
            value={form.values.email}
            onChange={(event) =>
              form.setFieldValue("email", event.currentTarget.value)
            }
            error={form.errors.email ? "Invalid email" : null}
            radius="md"
          />

          <PasswordInput
            required
            label="Password"
            placeholder="Your password"
            value={form.values.password}
            onChange={(event) =>
              form.setFieldValue("password", event.currentTarget.value)
            }
            error={
              form.errors.password
                ? "Password should include at least 6 characters"
                : null
            }
            radius="md"
          />

          {type === "register" ? (
            <Checkbox
              label="I accept terms and conditions"
              checked={form.values.terms}
              onChange={(event) =>
                form.setFieldValue("terms", event.currentTarget.checked)
              }
            />
          ) : null}
        </Stack>

        <Group justify="space-between" mt="xl">
          <Anchor
            component="button"
            type="button"
            c="dimmed"
            onClick={() => toggle()}
            size="xs"
          >
            {type === "register"
              ? "Already have an account? Login"
              : "Don't have an account? Register"}
          </Anchor>
          <Button type="submit" loading={pending} radius="xl">
            {upperFirst(type)}
          </Button>
        </Group>
      </Form>
    </Paper>
  );
}
