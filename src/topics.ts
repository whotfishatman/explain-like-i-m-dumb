export type Topic = {
  title: string;
  match: RegExp;
  answers: [string, string, string, string, string];
};

export const topics: Topic[] = [
  {
    title: 'Quantum entanglement',
    match: /\b(entanglement|entangled|quantum)\b/i,
    answers: [
      'Two tiny particles can share a surprising connection, even when they’re far apart.',
      'Imagine rolling two dice far apart and finding patterns in their results that ordinary dice can’t produce. Entangled particles can do something like that.',
      'Two particles can act like parts of one system, even when they’re miles apart. Each measurement looks random on its own. Compare the results, though, and you’ll find patterns that ordinary pairs of objects can’t reproduce.',
      'Entangled particles share a quantum state. Measurements along different axes can reveal stronger correlations than any model based on local, predetermined answers allows. Neither observer can use this to send a message faster than light.',
      'A bipartite state is entangled if its density operator cannot be expressed as a convex mixture of product states. For a spin singlet, the correlation along axes separated by θ is −cos θ. Suitable measurement settings violate the CHSH bound of 2 while preserving no-signalling.',
    ],
  },
  {
    title: 'Artificial intelligence',
    match:
      /\b(ai|artificial intelligence|machine learning|neural networks?)\b/i,
    answers: [
      'A computer can learn what a cat looks like by seeing lots of cat pictures.',
      'Show a program thousands of photos marked “cat” or “no cat.” With practice, it gets better at spotting cats in new photos.',
      'AI lets computers do tasks like recognizing speech or sorting photos. One common approach is to show a model examples and let it learn patterns it can use when it sees something new.',
      'AI covers methods for prediction, reasoning and decision making. In supervised learning, a model adjusts its parameters using labeled examples. Testing it on unseen data helps reveal whether it learned useful patterns.',
      'In supervised learning, empirical risk minimization selects a function by optimizing average training loss, often with regularization. Generalization depends on the hypothesis class, optimization procedure and relationship between training and deployment distributions.',
    ],
  },
  {
    title: 'Blockchain',
    match: /\b(blockchain|bitcoin|crypto|cryptocurrency)\b/i,
    answers: [
      'Imagine a notebook that lots of people keep copies of. They agree on each new page.',
      'Think of a shared scorebook. Each page has a fingerprint of the last one. Change an old score and the fingerprints stop matching.',
      'A blockchain is a shared record of transactions. Computers group new entries into blocks. Each block includes a digital fingerprint of the previous one, so changing an old entry leaves a trail.',
      'Network participants validate blocks under shared rules. Each block references its predecessor by hash. Consensus determines which valid history the network accepts when competing versions appear.',
      'A blockchain combines hash-linked blocks with distributed consensus. In Bitcoin, nodes select the valid chain with the greatest cumulative proof of work. Finality is probabilistic because a competing branch can overtake the current chain.',
    ],
  },
  {
    title: 'Climate change',
    match: /\b(climate|global warming|greenhouse gases|carbon dioxide)\b/i,
    answers: [
      'Extra gases in the air slow down how fast Earth loses heat, like a thicker blanket.',
      'Burning coal, oil and gas adds carbon dioxide to the air. That makes it harder for heat to escape into space, so Earth warms up.',
      'Sunlight warms Earth, and Earth sends heat back toward space. Greenhouse gases absorb some of that outgoing heat. Adding more of these gases warms the planet and changes rainfall and weather patterns over time.',
      'Rising greenhouse gas concentrations reduce outgoing infrared radiation at a given surface temperature. The resulting energy imbalance warms the oceans and atmosphere, affecting sea levels and precipitation.',
      'Anthropogenic greenhouse gases increase infrared optical depth, raising the effective emission altitude in parts of the spectrum. The colder emitting layers initially radiate less energy to space. Warming and feedbacks then alter the top-of-atmosphere energy balance.',
    ],
  },
];
