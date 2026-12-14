export type Topic = {
  title: string;
  match: RegExp;
  answers: [string, string, string, string, string];
};

export const topics: Topic[] = [
  {
    title: 'Quantum entanglement',
    match: /\b(entanglement|entangled)\b/i,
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
  {
    title: 'Microservices',
    match: /\bmicroservices?\b/i,
    answers: [
      'Different little programs each do one job and talk to each other.',
      'An online shop might have one program for orders and another for deliveries. When you buy shoes, the order program tells the delivery program what to send.',
      'Microservices split an application into services that can be updated independently. A shop could change how it calculates shipping without releasing a new version of its checkout service.',
      'Each service owns a business capability and exposes a contract through an API or events. Independent releases come at a cost. Teams must handle network failures, version contracts and trace requests across services.',
      'A service boundary defines a local consistency boundary. A checkout spanning inventory and payments may coordinate local transactions through a saga. Idempotent handlers tolerate duplicate events, while compensating actions handle partial failure.',
    ],
  },
  {
    title: 'How APIs work',
    match: /\bapis?\b/i,
    answers: [
      'An API is a way for one program to ask another for something.',
      'A weather app asks a weather service for tomorrow’s forecast. The API tells the app how to ask and what kind of reply to expect.',
      'An API is an agreement between programs. For example, a weather app sends a city and a date, then receives temperatures in a predictable format. The app can use the forecast without knowing how it was calculated.',
      'An application programming interface specifies operations, inputs, outputs and errors. A web API might accept an HTTP GET request for a forecast and return JSON with units and timestamps.',
      'An API contract includes behavioral guarantees alongside data schemas. For a paginated forecast endpoint, ordering, cursor stability and error semantics can all affect compatibility even if the response fields remain unchanged.',
    ],
  },
  {
    title: 'Photosynthesis',
    match: /\bphotosynthesis\b/i,
    answers: [
      'Plants use sunlight to make food from air and water.',
      'Leaves catch light and use its energy to build sugars from carbon dioxide and water. Oxygen comes out along the way.',
      'A leaf is a tiny solar-powered kitchen. It captures energy from sunlight and uses it to turn carbon dioxide into ingredients for sugar. The plant can store this energy or use it to grow.',
      'Inside chloroplasts, light reactions split water and produce oxygen, ATP and NADPH. The Calvin cycle uses ATP and NADPH to convert carbon dioxide into sugar precursors.',
      'Photosystem II oxidizes water. Electron transport builds a proton gradient that drives ATP synthesis, while photosystem I supports NADPH production. In the stroma, Rubisco fixes carbon dioxide into intermediates that the Calvin cycle reduces to triose phosphates.',
    ],
  },
  {
    title: 'Black holes',
    match: /\bblack holes?\b/i,
    answers: [
      'A black hole is a place where gravity is so strong that even light can’t get out.',
      'Imagine swimming toward a waterfall. Past a certain point, even the fastest swimmer can’t get back. A black hole has a boundary like that for light.',
      'A black hole has a boundary called the event horizon. Once something crosses it, every possible route forward leads farther inside in a simple, nonrotating black hole. We can still see hot material glowing outside it.',
      'An event horizon separates events that can send signals to distant observers from those that cannot. Astronomers infer black holes from nearby orbital motion, radiation from accreting matter and gravitational waves.',
      'In asymptotically flat spacetime, the future event horizon is the boundary of the causal past of future null infinity. For a Schwarzschild black hole it lies at areal radius 2GM/c². The coordinate singularity there disappears in regular horizon-crossing coordinates.',
    ],
  },
];
