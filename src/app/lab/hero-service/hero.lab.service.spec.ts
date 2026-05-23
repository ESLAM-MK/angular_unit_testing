import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';


import { HeroServiceForLab } from './hero.lab.service';
import { IHero } from '../../models/ihero';

describe("hero service (for lab):", () => {
    let service: HeroServiceForLab;
    let httpMock: HttpTestingController;

    const mockHeroes: IHero[] = [
        { id: 1, name: "spiderMan", strength: 15 },
        { id: 2, name: "Hulk", strength: 20 },
        { id: 3, name:"Hercules", strength:18}
    ];

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                HeroServiceForLab,
                provideHttpClientTesting(),
            ] 
        });

        service = TestBed.inject(HeroServiceForLab);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it("should make a GET request to fetch heroes and emit the returned heroes", () => {
        service.getHeroes().subscribe((heroes) => {
            expect(heroes.length).toBe(3);
            expect(heroes).toEqual(mockHeroes);
        });

        const req = httpMock.expectOne(service.heroesUrl);

        expect(req.request.method).toBe("GET");

        req.flush(mockHeroes);
    });

    it("should make a PUT request to update a hero and emit the updated hero", () => {
        const myUpdatedHero: IHero = { id: 1, name: "spiderMan Updated", strength: 16 };

        service.updateHero(myUpdatedHero).subscribe((hero) => {
            expect(hero).toEqual(myUpdatedHero);
        });

        const req = httpMock.expectOne(`${service.heroesUrl}/${myUpdatedHero.id}`);

        expect(req.request.method).toBe("PUT");
        expect(req.request.body).toEqual(myUpdatedHero);

        req.flush(myUpdatedHero);
    });
});