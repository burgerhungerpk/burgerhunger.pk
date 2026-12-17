export type AuthUser = {
  phone: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  gender: "Male" | "Female" | "Other";
  dateOfBirth: string;
};

/** Sample profile until real account data comes from the API. */
export function sampleUserFromPhone(phone: string): AuthUser {
  return {
    phone,
    firstName: "Mubashir",
    lastName: "Ullah",
    fullName: "Mubashir Ullah",
    email: "mubashiruj5@gmail.com",
    gender: "Male",
    dateOfBirth: "2003-12-01",
  };
}

export function parsePhoneDigits(value: string) {
  let rest = value;
  if (rest.startsWith("+92 | ")) rest = rest.slice(6);
  else if (rest.startsWith("+92 |")) rest = rest.slice(5);
  else if (rest.startsWith("+92")) rest = rest.slice(3);

  let digits = rest.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}
