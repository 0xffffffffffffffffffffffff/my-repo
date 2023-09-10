const { Helper, Model } = require('casbin')
const { insertCasbData, updateCasbData, deleteCasbData } = require('../rpc/rpc')
const { getPolicyAll, getPolicyId } = require('../service/casbin')

const fillPolicy = function (policy) {
  const p = {
    p_type: policy.pType ? policy.pType : '',
    v0: policy.v0 ? policy.v0 : '',
    v1: policy.v1 ? policy.v1 : '',
    v2: policy.v2 ? policy.v2 : '',
    v3: policy.v3 ? policy.v3 : '',
    v4: policy.v4 ? policy.v4 : '',
  }
  return p
}

class CasbinRpcAdapter {
  constructor() {
    console.log('casbin rpc adapter.')
  }

  static async newAdapter() {
    return new CasbinRpcAdapter()
  }

  loadPolicyLine(policy, model) {
    let line = policy.pType
    if (policy.v0) {
      line += ', ' + policy.v0
    }
    if (policy.v1) {
      line += ', ' + policy.v1
    }
    if (policy.v2) {
      line += ', ' + policy.v2
    }
    if (policy.v3) {
      line += ', ' + policy.v3
    }
    if (policy.v4) {
      line += ', ' + policy.v4
    }
    Helper.loadPolicyLine(line, model)
  }

  async loadPolicy(model) {
    const cs = await getPolicyAll()
    for (const c of cs) {
      let policy = {}
      const data = c.dataValues
      if (data.p_type.length > 0) {
        policy.pType = data.p_type
      }
      if (data.v0.length > 0) {
        policy.v0 = data.v0
      }
      if (data.v1.length > 0) {
        policy.v1 = data.v1
      }
      if (data.v2.length > 0) {
        policy.v2 = data.v2
      }
      if (data.v3.length > 0) {
        policy.v3 = data.v3
      }
      if (data.v4.length > 0) {
        policy.v4 = data.v4
      }
      this.loadPolicyLine(policy, model)
    }
  }

  savePolicyLine(pType, rule) {
    const [v0, v1, v2, v3, v4, v5] = rule
    const policy = { pType, v0, v1, v2, v3, v4, v5 }
    return policy
  }

  async savePolicy(model) {
    const policyRuleAST = model.model.get('p')
    const groupingPolicyAST = model.model.get('g')

    for (const [pType, ast] of policyRuleAST) {
      for (const rule of ast.policy) {
        const policy = this.savePolicyLine(pType, rule)
        let p = fillPolicy(policy)
        const id = await getPolicyId(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4)
        if (id == null) {
          await insertCasbData(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4, 1)
        }
      }
    }

    for (const [pType, ast] of groupingPolicyAST) {
      for (const rule of ast.policy) {
        const policy = this.savePolicyLine(pType, rule)
        let p = fillPolicy(policy)
        const id = await getPolicyId(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4)
        if (id == null) {
          await insertCasbData(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4, 1)
        }
      }
    }

    return true
  }

  async addPolicy(sec, pType, rule) {
    const policy = this.savePolicyLine(pType, rule)
    let p = fillPolicy(policy)
    const id = await getPolicyId(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4)
    if (id == null) {
      await insertCasbData(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4, 1)
    }
  }


  async removePolicy(sec, pType, rule) {
    const policy = this.savePolicyLine(pType, rule)
    let p = fillPolicy(policy)
    const id = await getPolicyId(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4)
    if (id != null) {
      await deleteCasbData(id)
    }
  }

  async addPolicies(sec, pType, rules) {
    for (const rule of rules) {
      const policy = this.savePolicyLine(pType, rule)
      let p = fillPolicy(policy)
      const id = await getPolicyId(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4)
      if (id == null) {
        await insertCasbData(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4, 1)
      }
    }
  }

  async removePolicies(sec, pType, rules) {
    for (const rule of rules) {
      const policy = this.savePolicyLine(pType, rule)
      let p = fillPolicy(policy)
      const id = await getPolicyId(p.p_type, p.v0, p.v1, p.v2, p.v3, p.v4)
      if (id != null) {
        await deleteCasbData(id)
      }
    }
  }
}

module.exports = CasbinRpcAdapter