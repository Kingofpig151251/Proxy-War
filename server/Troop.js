class Troop {
  constructor(name, funding) {
    this.name = name;
    this.funding = funding;
    this.force = 0;
    this.arms = 0;
    this.food = 0;
    this.winAttributes = 0;
    this.skill = '';
  }

  updateFromBattleMessage(message) {
    // Convert to numbers and check for non-numeric values
    let force = Number(message.force);
    let arms = Number(message.arms);
    let food = Number(message.food);
    let skill = message.skill;
    if (Number.isNaN(force) || Number.isNaN(arms) || Number.isNaN(food) || force < 0 || arms < 0 || food < 0) {
      throw new Error('Force, arms, and food must be numeric values and cannot be negative.');
    }

    // Check if the total does not exceed the funding
    if (force + arms + food > this.funding) {
      throw new Error('The total of force, arms, and food cannot exceed the funding.');
    }

    // Update the properties
    this.force = force;
    this.arms = arms;
    this.food = food;
    this.funding -= force + arms + food;
    this.skill = skill;

    //if successful, consloe log the values
    console.log('Force:', this.force);
    console.log('Arms:', this.arms);
    console.log('Food:', this.food);
    console.log('Funding:', this.funding);
    console.log('Skill:', this.skill);
  }
}
module.exports = Troop;