import {
  Code,
  Group,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { Link } from "@remix-run/react";
import { Bell, LogOut, Moon, Sun } from "lucide-react";
import { useState } from "react";

const data = [
  { link: "", label: "Notifications", icon: Bell },
  { link: "", label: "Billing", icon: Bell },
  { link: "", label: "Security", icon: Bell },
  { link: "", label: "SSH Keys", icon: Bell },
  { link: "", label: "Databases", icon: Bell },
  { link: "", label: "Authentication", icon: Bell },
  { link: "", label: "Other Settings", icon: Bell },
];

export default function SideNavBar() {
  const [active, setActive] = useState("Billing");
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("dark", {
    getInitialValueInEffect: true,
  });

  const links = data.map((item) => (
    <Link
      className={
        "group flex items-center rounded-[--mantine-radius-sm] px-[--mantine-spacing-sm] py-[--mantine-spacing-xs] text-sm font-medium no-underline hover:bg-[light-dark(var(--mantine-color-blue-7),var(--mantine-color-dark-7))] data-[active=true]:bg-[light-dark(var(--mantine-color-white),var(--mantine-color-blue-light))] data-[active=true]:text-[--mantine-color-blue-filled]"
      }
      data-active={item.label === active || undefined}
      to={item.link}
      key={item.label}
      onClick={(event) => {
        event.preventDefault();
        setActive(item.label);
      }}
    >
      <item.icon
        className="mr-[--mantine-spacing-sm] h-6 w-6 text-[--mantine-color-blue-1] group-hover:text-[--mantine-color-white] group-data-[active=true]:text-[--mantine-color-blue-filled]"
        strokeWidth={"1.5px"}
      />
      <span>{item.label}</span>
    </Link>
  ));

  return (
    <nav className="flex w-full max-w-72 flex-col bg-[light-dark(var(--mantine-color-blue-filled),var(--mantine-color-dark-6))] p-[--mantine-spacing-md] text-[--mantine-color-white] dark:border-r dark:border-[light-dark(var(--mantine-color-gray-3),var(--mantine-color-dark-4))]">
      <div className={"flex-1"}>
        <Group
          className={
            "mb-[calc(var(--mantine-spacing-md)*1.5)] border-b border-[--mantine-color-blue-7] pb-[--mantine-spacing-md] dark:border-[light-dark(var(--mantine-color-gray-3),var(--mantine-color-dark-4))]"
          }
          justify="space-between"
        >
          GSD
          <Code
            fw={700}
            className={
              "bg-[--mantine-color-blue-7] text-[--mantine-color-white]"
            }
          >
            v0.1.0
          </Code>
        </Group>
        {links}
      </div>

      <div
        className={
          "mt-[--mantine-spacing-md] border-t border-[--mantine-color-blue-7] pt-[--mantine-spacing-md] dark:border-[light-dark(var(--mantine-color-gray-3),var(--mantine-color-dark-4))]"
        }
      >
        <Link
          to="#"
          className={
            "group flex items-center rounded-[--mantine-radius-sm] px-[--mantine-spacing-sm] py-[--mantine-spacing-xs] text-sm font-medium no-underline hover:bg-[light-dark(var(--mantine-color-blue-7),var(--mantine-color-dark-7))] data-[active=true]:bg-[light-dark(var(--mantine-color-white),var(--mantine-color-blue-light))] data-[active=true]:text-[--mantine-color-blue-filled]"
          }
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setColorScheme(computedColorScheme === "light" ? "dark" : "light");
          }}
        >
          {computedColorScheme === "dark" ? (
            <>
              <Sun
                className="mr-[--mantine-spacing-sm] h-6 w-6 text-[--mantine-color-blue-1] group-hover:text-[--mantine-color-white] group-data-[active=true]:text-[--mantine-color-blue-filled]"
                strokeWidth={"1.5px"}
              />
              <span>Turn up the light</span>
            </>
          ) : (
            <>
              <Moon
                className="mr-[--mantine-spacing-sm] h-6 w-6 text-[--mantine-color-blue-1] group-hover:text-[--mantine-color-white] group-data-[active=true]:text-[--mantine-color-blue-filled]"
                strokeWidth={"1.5px"}
              />
              <span>Dim the light</span>
            </>
          )}
        </Link>

        <Link
          to="#"
          className={
            "group flex items-center rounded-[--mantine-radius-sm] px-[--mantine-spacing-sm] py-[--mantine-spacing-xs] text-sm font-medium no-underline hover:bg-[light-dark(var(--mantine-color-blue-7),var(--mantine-color-dark-7))] data-[active=true]:bg-[light-dark(var(--mantine-color-white),var(--mantine-color-blue-light))] data-[active=true]:text-[--mantine-color-blue-filled]"
          }
          onClick={(event) => event.preventDefault()}
        >
          <LogOut
            className="mr-[--mantine-spacing-sm] h-6 w-6 text-[--mantine-color-blue-1] group-hover:text-[--mantine-color-white] group-data-[active=true]:text-[--mantine-color-blue-filled]"
            strokeWidth={"1.5px"}
          />
          <span>Logout</span>
        </Link>
      </div>
    </nav>
  );
}
