/**
 * An abomination of a data structure.
 * Supports bogosort, bogoinsert, and bogodelete operations.
 */
export class BogoBox<T> {
    #items;

    constructor(items: T[]) {
        this.#items = items || [];
    }

    /**
     * Generates a random number between min and max.
     * @param min The minimum number for the random range, inclusive.
     * @param max The maximum number for the random range, exlusive.
     */
    #randomInteger(min: number, max: number) {
        return Math.floor(Math.random() * (max - min)) + min;
    }

    /**
     * Returns the number of items in the box.
     */
    get size(): number {
        return this.#items.length;
    }

    /**
     * Empties the box.
     */
    empty() {
        this.#items = [];
    }

    bogodelete(item: T) {
        this.#items.splice(this.bogosearch(item), 1);
    }

    bogosearch(item: T) {
        let i = 1;

        while (true) {
            console.log(`Attempts: ${i}`);

            let index = this.#randomInteger(0, this.size);

            if (this.#items[index] === item) {
                return index;
            }

            i++;
        }
    }

    bogoinsert(item: T, pos: number) {
        let i = 1;
        
        while (true) {
            console.log(`Attempts: ${i}`);

            let index = this.#randomInteger(0, this.size);

            if (index === pos) {
                this.#items.splice(index, 0, item);
            }

            i++;
        }
    }
}