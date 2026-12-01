import userSettingReducer, { addUserLanguage } from "../userSettings";

describe("userSettings slice", () => {
  test("returns initial state with userLanguage set to 'en'", () => {
    const state = userSettingReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({ userLanguage: "en" });
  });

  test("addUserLanguage updates userLanguage", () => {
    const prevState = { userLanguage: "en" };
    const nextState = userSettingReducer(prevState, addUserLanguage("malayalam"));
    expect(nextState.userLanguage).toBe("malayalam");
  });
});
