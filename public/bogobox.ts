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
     * @param max The maximum number for the random range, exclusive.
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

    /**
     * Attempts to delete the item specified.
     * 
     * WARNING: This operation may not finish, especially if the item does not exist in the box!
     * 
     * @param item The item to delete.
     */
    bogodelete(item: T): void {
        this.#items.splice(this.bogosearch(item), 1);
    }

    /**
     * Attempts to search for the item specified, returning the index on success.
     * 
     * WARNING: This operation may not finish, especially if the item does not exist in the box!
     * 
     * @param item The item to search for.
     * @returns The index of the item found in the box.
     */
    bogosearch(item: T): number {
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

    /**
     * Inserts the item into the box.
     * 
     * WARNING: This operation may not finish!
     * 
     * @param item The item to insert.
     */
    bogoinsert(item: T, pos: number): void {
        let i = 1;
        
        while (true) {
            console.log(`Attempts: ${i}`);

            let index = this.#randomInteger(0, this.size);

            if (index === pos) {
                this.#items.splice(index, 0, item);
                return;
            }

            i++;
        }
    }
}