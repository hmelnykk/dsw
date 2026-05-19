import app from "./app.js";
import { createOutputStrategy } from "./output/create-output-strategy.js";

const PORT = process.env.PORT || 3001;

const outputStrategy = await createOutputStrategy();

app.listen(PORT, () => {
  void outputStrategy.send(`Server started on port ${PORT}`);
});
