import scrambled from 'puppyscrambled';

export const createId = (len = 3) => scrambled.getScrambled(len, len);

export const id = createId();

export default id;