import scrambled from 'puppyscrambled';

export const createId = () => scrambled.getRandomChar() + scrambled.getRandomChar() + scrambled.getRandomChar();

export const id = createId();

export default id;