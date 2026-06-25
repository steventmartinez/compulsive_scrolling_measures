//-----------------------------------------------//
// Temporal Experience of Pleasure Scale Header
//-----------------------------------------------//
var teps_header = {
  data: {
    trial_id: "teps_header",
},
    type: jsPsychInstructions,
    pages: function(){
      pageOne =  "<p><div style ='line-height: 1.25; font-size:4vw;'><b>Temporal Experience of Pleasure Scale (TEPS)</b></div></p>"
     return [pageOne]
  },
  show_clickable_nav: true,
  css_classes: ['custom_padding'],
}

//-----------------------------------------------//
// Temporal Experience of Pleasure Scale (TEPS)
//----------------------------------------------//
var teps = {
  data: {
    trial_id: "teps"
},
    type: jsPsychSurvey,
    survey_json: {
    showQuestionNumbers: false,
    title: 'Below you will find a list of statements that may or may not be true for you. Please read each statement carefully and decide how true that statement is for you in general. Please respond to all items.',
    completeText: 'Next',
    elements:
      [
        {
          type: 'radiogroup',
          title: "When something exciting is coming up in my life, I really look forward to it", 
          name: 'teps_anticipatory_Q1', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "The sound of crackling wood in the fireplace is very relaxing", 
          name: 'teps_consummatory_Q1', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "When I think about eating my favorite food, I can almost taste how good it is", 
          name: 'teps_anticipatory_Q2', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "I love the sound of rain on the windows when I'm lying in my warm bed", 
          name: 'teps_consummatory_Q2', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "The smell of freshly cut grass is enjoyable to me", 
          name: 'teps_consummatory_Q3', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "I enjoy taking a deep breath of fresh air when I walk outside", 
          name: 'teps_consummatory_Q4', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: `I don't look forward to things like eating out at restaurants`, 
          name: 'teps_anticipatory_Q3', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "A hot cup of coffee or tea on a cold morning is very satisfying to me", 
          name: 'teps_consummatory_Q5', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "I love it when people play with my hair", 
          name: 'teps_consummatory_Q6', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "I really enjoy the feeling of a good yawn", 
          name: 'teps_consummatory_Q7', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "When I'm on my way to an amusement park, I can hardly wait to ride the roller coasters", 
          name: 'teps_anticipatory_Q4', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: `I get so excited the night before a major holiday I can hardly sleep`, 
          name: 'teps_anticipatory_Q5', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "I appreciate the beauty of a fresh snowfall", 
          name: 'teps_consummatory_Q8', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "When I think of something tasty, like a chocolate chip cookie, I have to have one", 
          name: 'teps_anticipatory_Q6', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "Looking forward to a pleasurable experience is in itself pleasurable", 
          name: 'teps_anticipatory_Q7', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "I look forward to a lot of things in my life", 
          name: 'teps_anticipatory_Q8', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "When ordering something off the menu, I imagine how good it will taste", 
          name: 'teps_anticipatory_Q9', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "When I hear about a new movie starring my favorite actor, I can't wait to see it", 
          name: 'teps_anticipatory_Q10', 
          choices: ['Very false for me', 'Moderately false for me', 'Slightly false for me', 'Slightly true for me', 'Moderately true for me', 'Very true for me'],
          colCount: 0, 
          isRequired: true,
        }, 
      ]
    },
  };


//------------------------------------//
// TEPS Timeline
//------------------------------------//
var teps_timeline = {
      timeline: [teps_header, teps]
};