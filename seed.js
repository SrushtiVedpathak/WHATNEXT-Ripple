/*const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Scenario = require('./models/Scenario');
const Situation = require('./models/Situation');

dotenv.config();

const seed = async () => {
  await connectDB();

  await Scenario.deleteMany({});
  await Situation.deleteMany({});

  const scenario = await Scenario.create({
    title: 'Event Management',
    description: 'Manage a college event with limited budget, time and resources.',
    category: 'Management',
    difficulty: 'Medium',
  });

  // Final situations (created first so we can link back to them)
  const successFinal = await Situation.create({
    scenarioId: scenario._id,
    title: 'Event Completed',
    description: 'The event wrapped up and attendees had a great time.',
    isFinal: true,
    finalOutcomeText: 'Event completed successfully! Your decisions balanced budget, risk and resources well.',
    choices: [],
  });

  const cancelledFinal = await Situation.create({
    scenarioId: scenario._id,
    title: 'Event Cancelled',
    description: 'The event had to be cancelled.',
    isFinal: true,
    finalOutcomeText: 'The event was cancelled. Not the outcome you hoped for, but sometimes it is the safest call.',
    choices: [],
  });

  // Situation 2: Budget Problem
  const budgetProblem = await Situation.create({
    scenarioId: scenario._id,
    title: 'Budget Problem',
    description: 'Costs are rising and you are close to going over budget.',
    timeLimitSeconds: 25,
    choices: [
      {
        text: 'Cut catering costs',
        consequence: 'You save money, but some attendees are unhappy with the food.',
        score: 5,
        budgetChange: 15,
        riskChange: 5,
        resourceChange: -5,
        nextSituation: successFinal._id,
      },
      {
        text: 'Ask sponsors for more funding',
        consequence: 'A sponsor agrees to help, improving your budget significantly.',
        score: 10,
        budgetChange: 25,
        riskChange: -5,
        resourceChange: 0,
        nextSituation: successFinal._id,
      },
      {
        text: 'Cancel the event',
        consequence: 'You decide the financial risk is too high and cancel.',
        score: -15,
        budgetChange: 0,
        riskChange: -20,
        resourceChange: 0,
        nextSituation: cancelledFinal._id,
      },
    ],
  });

  // Situation 1: Venue Problem (the starting situation)
  const venueProblem = await Situation.create({
    scenarioId: scenario._id,
    title: 'Venue Problem',
    description: 'Your venue has suddenly become unavailable, just two weeks before the event.',
    timeLimitSeconds: 30,
    choices: [
      {
        text: 'Find another venue',
        consequence: 'You secure a new venue, but it costs more than expected.',
        score: 5,
        budgetChange: -20,
        riskChange: 5,
        resourceChange: -10,
        nextSituation: budgetProblem._id,
      },
      {
        text: 'Reduce event size and move to campus hall',
        consequence: 'A smaller, free venue is available, saving money but limiting attendance.',
        score: 5,
        budgetChange: 10,
        riskChange: -5,
        resourceChange: -15,
        nextSituation: budgetProblem._id,
      },
      {
        text: 'Cancel the event',
        consequence: 'You decide it is too risky to continue without a venue.',
        score: -20,
        budgetChange: 0,
        riskChange: -10,
        resourceChange: 0,
        nextSituation: cancelledFinal._id,
      },
    ],
  });

  scenario.startingSituation = venueProblem._id;
  await scenario.save();

  console.log('Seed data created successfully:');
  console.log('Scenario:', scenario.title, scenario._id.toString());
  console.log('Starting situation:', venueProblem.title, venueProblem._id.toString());

  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
}); */

const dotenv = require('dotenv');

const connectDB = require('./config/db');

const Scenario = require('./models/Scenario');
const Situation = require('./models/Situation');

dotenv.config();

const seed = async () => {
  await connectDB();

  // Clear old scenario data
  await Scenario.deleteMany({});
  await Situation.deleteMany({});

  // Create the main scenario
  const scenario = await Scenario.create({
    title: 'The Last-Minute Project',
    description:
      'You are a second-year Computer Engineering student working on a group web development project with a deadline approaching fast.',
    category: 'Education',
    difficulty: 'Medium',
  });

  // Final outcomes
  const excellentFinal = await Situation.create({
    scenarioId: scenario._id,
    title: 'Project Completed Successfully',
    description:
      'Your team completes the project and is ready for the viva.',
    isFinal: true,
    finalOutcomeText:
      'You demonstrated strong planning, teamwork, problem-solving and responsible decision-making. Your choices helped the team stay in control of the project.',
    choices: [],
  });

  const goodFinal = await Situation.create({
    scenarioId: scenario._id,
    title: 'Project Submitted',
    description:
      'The project is submitted, although the team faced several difficulties.',
    isFinal: true,
    finalOutcomeText:
      'The project was completed, but the experience showed areas where better planning and teamwork could have helped. Every decision gave you something to learn.',
    choices: [],
  });

  const riskyFinal = await Situation.create({
    scenarioId: scenario._id,
    title: 'Project Under Pressure',
    description:
      'The project reaches the deadline with several problems still unresolved.',
    isFinal: true,
    finalOutcomeText:
      'Last-minute decisions created additional pressure for the team. This experience highlights the importance of planning ahead, communicating clearly and solving problems systematically.',
    choices: [],
  });

  // Situation 5: Viva
  const viva = await Situation.create({
    scenarioId: scenario._id,
    title: 'The Viva',
    description:
      'The project is ready for submission. During the viva, the teacher asks you to explain the part of the project you worked on.',
    timeLimitSeconds: 30,
    choices: [
      {
        text: 'Honestly explain your contribution',
        consequence:
          'You clearly explain what you built and what you learned during the project.',
        score: 15,
        budgetChange: 0,
        riskChange: -10,
        resourceChange: 5,
        nextSituation: excellentFinal._id,
      },
      {
        text: 'Pretend you understand everything',
        consequence:
          'You manage some questions but struggle when the teacher asks for technical details.',
        score: 5,
        budgetChange: 0,
        riskChange: 10,
        resourceChange: 0,
        nextSituation: goodFinal._id,
      },
      {
        text: 'Ask your teammate to answer everything',
        consequence:
          'Your teammate answers, but the teacher notices that you are not familiar with your own contribution.',
        score: -10,
        budgetChange: 0,
        riskChange: 20,
        resourceChange: -5,
        nextSituation: riskyFinal._id,
      },
    ],
  });

  // Situation 4: Deadline
  const deadline = await Situation.create({
    scenarioId: scenario._id,
    title: 'The Deadline Is Tomorrow',
    description:
      'There is only one day left. Your team still has a few unfinished features and some bugs.',
    timeLimitSeconds: 30,
    choices: [
      {
        text: 'Prioritize essential features',
        consequence:
          'The team focuses on the important features and fixes the most critical bugs first.',
        score: 15,
        budgetChange: 0,
        riskChange: -10,
        resourceChange: 10,
        nextSituation: viva._id,
      },
      {
        text: 'Try to finish every feature',
        consequence:
          'The team works under heavy pressure and introduces a few new bugs while trying to do everything.',
        score: 5,
        budgetChange: 0,
        riskChange: 10,
        resourceChange: -5,
        nextSituation: viva._id,
      },
      {
        text: 'Submit the current version immediately',
        consequence:
          'You avoid more last-minute problems, but several planned features remain incomplete.',
        score: 0,
        budgetChange: 0,
        riskChange: 5,
        resourceChange: -10,
        nextSituation: viva._id,
      },
    ],
  });

  // Situation 3: Technical Problem
  const technicalProblem = await Situation.create({
    scenarioId: scenario._id,
    title: 'A Major Technical Problem',
    description:
      'While integrating the project, an important feature suddenly stops working.',
    timeLimitSeconds: 30,
    choices: [
      {
        text: 'Debug the problem systematically',
        consequence:
          'You reproduce the problem, check the code step by step and identify the actual cause.',
        score: 15,
        budgetChange: 0,
        riskChange: -10,
        resourceChange: 10,
        nextSituation: deadline._id,
      },
      {
        text: 'Search for a quick fix and hope it works',
        consequence:
          'The quick fix appears to work, but you are not completely sure whether it created another problem.',
        score: 5,
        budgetChange: 0,
        riskChange: 10,
        resourceChange: -5,
        nextSituation: deadline._id,
      },
      {
        text: 'Ask another developer for help',
        consequence:
          'You get guidance from someone experienced and understand what caused the problem.',
        score: 10,
        budgetChange: 0,
        riskChange: -5,
        resourceChange: 5,
        nextSituation: deadline._id,
      },
    ],
  });

  // Situation 2: Team Member Problem
  const teamProblem = await Situation.create({
    scenarioId: scenario._id,
    title: 'A Team Member Is Falling Behind',
    description:
      'One of your teammates has not completed their assigned part of the project.',
    timeLimitSeconds: 30,
    choices: [
      {
        text: 'Talk to them and understand the problem',
        consequence:
          'You discover that they are struggling with a technical task and help divide the work more effectively.',
        score: 15,
        budgetChange: 0,
        riskChange: -10,
        resourceChange: 10,
        nextSituation: technicalProblem._id,
      },
      {
        text: 'Do their work yourself',
        consequence:
          'You finish their part, but now your own work is delayed.',
        score: 5,
        budgetChange: 0,
        riskChange: 5,
        resourceChange: -10,
        nextSituation: technicalProblem._id,
      },
      {
        text: 'Immediately report them to the teacher',
        consequence:
          'The teacher is informed, but the team loses time dealing with the conflict.',
        score: 0,
        budgetChange: 0,
        riskChange: 10,
        resourceChange: -5,
        nextSituation: deadline._id,
      },
    ],
  });

  // Situation 1: Project Planning
  const projectPlanning = await Situation.create({
    scenarioId: scenario._id,
    title: 'Project Planning',
    description:
      'Your group has just received a web development project. The deadline is close and everyone is ready to start coding.',
    timeLimitSeconds: 30,
    choices: [
      {
        text: 'Create a plan and divide the work',
        consequence:
          'The team agrees on responsibilities and creates a clear plan before starting development.',
        score: 15,
        budgetChange: 0,
        riskChange: -10,
        resourceChange: 10,
        nextSituation: teamProblem._id,
      },
      {
        text: 'Start coding immediately',
        consequence:
          'Everyone starts working quickly, but there is no clear division of responsibilities.',
        score: 5,
        budgetChange: 0,
        riskChange: 10,
        resourceChange: -5,
        nextSituation: teamProblem._id,
      },
      {
        text: 'Let everyone work independently',
        consequence:
          'The team members make progress individually, but their work does not fit together smoothly.',
        score: 0,
        budgetChange: 0,
        riskChange: 15,
        resourceChange: -10,
        nextSituation: technicalProblem._id,
      },
    ],
  });

  // Set the starting situation
  scenario.startingSituation = projectPlanning._id;

  await scenario.save();

  console.log('Seed data created successfully!');
  console.log('Scenario:', scenario.title);
  console.log(
    'Starting situation:',
    projectPlanning.title
  );

  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});

