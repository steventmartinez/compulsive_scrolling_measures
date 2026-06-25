//--------------------------------------------//
// Bergen Social Media Addiction Scale Header
//-------------------------------------------//
var bsmas_header = {
  data: {
    trial_id: "bsmas_header",
},
    type: jsPsychInstructions,
    pages: function(){
      pageOne =  "<p><div style ='line-height: 1.25; font-size:4vw;'><b>Bergen Social Media Addiction Scale (BSMAS)</b></div></p>"
     return [pageOne]
  },
  show_clickable_nav: true,
  css_classes: ['custom_padding'],
}

//------------------------------------//
// Bergen Social Media Addiction Scale
//------------------------------------//
var bsmas = {
  data: {
    trial_id: "bsmas"
},
    type: jsPsychSurvey,
    survey_json: {
    showQuestionNumbers: false,
    title: 'Here are six statements to consider. For each, answer: (1) Very rarely, (2) Rarely, (3) Sometimes, (4) Often, or (5) Very often.',
    completeText: 'Next',
    elements:
      [
        {
          type: 'radiogroup',
          title: "You spend a lot of time thinking about social media or planning how to use it.", 
          name: 'bsmas_thinking', 
          choices: ['Very rarely', 'Rarely', 'Sometimes', 'Often', 'Very often'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "You feel an urge to use social media more and more.", 
          name: 'bsmas_urge', 
          choices: ['Very rarely', 'Rarely', 'Sometimes', 'Often', 'Very often'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "You use social media in order to forget about personal problems.", 
          name: 'bsmas_problems', 
          choices: ['Very rarely', 'Rarely', 'Sometimes', 'Often', 'Very often'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "You have tried to cut down on the use of social media without success.", 
          name: 'bsmas_cutdown', 
          choices: ['Very rarely', 'Rarely', 'Sometimes', 'Often', 'Very often'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "You become restless or troubled if you are prohibited from using social media.", 
          name: 'bsmas_restless', 
          choices: ['Very rarely', 'Rarely', 'Sometimes', 'Often', 'Very often'],
          colCount: 0, 
          isRequired: true,
        }, 
        {
          type: 'radiogroup',
          title: "You use social media so much that it has had a negative impact on your job/studies.", 
          name: 'bsmas_negative', 
          choices: ['Very rarely', 'Rarely', 'Sometimes', 'Often', 'Very often'],
          colCount: 0, 
          isRequired: true,
        }, 
      ]
    },
  };


//------------------------------------//
// BSMAS Timeline
//------------------------------------//
var bsmas_timeline = {
      timeline: [bsmas_header, bsmas]
};