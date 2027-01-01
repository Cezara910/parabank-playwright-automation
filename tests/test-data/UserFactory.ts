import { faker } from '@faker-js/faker'

export type User = {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phoneNumber: string;
    ssn: string;
    username: string;
    password: string;
}

export function createUser(overrides: Partial<User> = {}): User {
    return {
        firstName: overrides.firstName ?? faker.person.firstName(),
        lastName: overrides.lastName ?? faker.person.lastName(),
        address: overrides.address ?? faker.location.streetAddress(),
        city: overrides.city ?? faker.location.city(),
        state: overrides.state ?? faker.location.state(),
        zipCode: overrides.zipCode ?? faker.location.zipCode(),
        phoneNumber: overrides.phoneNumber ?? faker.helpers.fromRegExp(/[0-9]{3}-[0-9]{3}-[0-9]{4}/),
        ssn: overrides.ssn ?? `${faker.string.numeric(3)}-${faker.string.numeric(2)}-${faker.string.numeric(4)}`,
        username: overrides.username ?? `user_${faker.string.uuid().slice(0,15)}`,
        password: overrides.password ?? faker.internet.password()
    }
}