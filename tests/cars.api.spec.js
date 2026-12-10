import { test, expect } from '@playwright/test';

test.use({
    storageState: 'playwright/.auth/user.json'
});

test.describe('Cars API tests', () => {

    test('Should create a car with valid data', async ({ request }) => {
        const carData = {
            carBrandId: 1,
            carModelId: 1,
            mileage: 10000
        };

        const response = await request.post('/api/cars', {
            data: carData
        });

        const body = await response.json();

        try {
            expect(response.status()).toBe(201);
            expect(body.status).toBe('ok');
            expect(body.data.id).toBeDefined();
            expect(body.data.carBrandId).toBe(carData.carBrandId);
            expect(body.data.carModelId).toBe(carData.carModelId);
            expect(body.data.mileage).toBe(carData.mileage);
        } finally {
            if (response.ok() && body.data?.id) {
                const deleteResponse = await request.delete(
                    `/api/cars/${body.data.id}`
                );

                expect(deleteResponse.ok()).toBeTruthy();
            }
        }
    });

    test('Should reject car creation without mileage', async ({ request }) => {
        const response = await request.post('/api/cars', {
            data: {
                carBrandId: 1,
                carModelId: 1
            }
        });

        expect(response.status()).toBe(400);

        const body = await response.json();

        expect(body.status).toBe('error');
    });

    test('Should reject car creation with negative mileage', async ({ request }) => {
        const response = await request.post('/api/cars', {
            data: {
                carBrandId: 1,
                carModelId: 1,
                mileage: -100
            }
        });

        expect(response.status()).toBe(400);

        const body = await response.json();

        expect(body.status).toBe('error');
    });

});